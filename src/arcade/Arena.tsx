import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type AnimationPlaybackControls,
} from 'motion/react'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import type { Player, Room } from '../lib/api'
import { displayName } from '../lib/format'
import { art, manifest } from '../scene/art'
import { crowd, sfx } from './fx'
import { fighter } from './roster'

const SPIN_SPEED = 540
const SCAN_SPEED = 24
const MIN_LANDING_TRAVEL = 3.5 * 360
// The curve's opening slope is 2, so a landing lasting travel * 2 / SPIN_SPEED seconds starts at exactly SPIN_SPEED.
const LANDING_EASE = [0.3, 0.6, 0.25, 1] as const
const CHARACTER_SCALE: Record<number, number> = { 2: 0.27, 3: 0.24, 5: 0.2, 10: 0.145 }

const POINTER = manifest.pointer
const TV = manifest['tv-head']
const PODIUM = manifest.podium

// Seats sit clockwise around the wheel with the top centre left free for the TV head.
const seatAngle = (seat: number, size: number) => 180 / size + (seat * 360) / size

function nearestSeat(rotation: number, size: number) {
  const angle = ((rotation % 360) + 360) % 360
  return (Math.round((angle - 180 / size) / (360 / size)) + size) % size
}

function landingTarget(current: number, seat: number, size: number, minTravel: number) {
  const jitter = (Math.random() - 0.5) * (360 / size) * 0.3
  const base = current + minTravel
  return base + ((((seatAngle(seat, size) + jitter - base) % 360) + 360) % 360)
}

function useBox() {
  const ref = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setBox({ w: entry.contentRect.width, h: entry.contentRect.height }))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, box] as const
}

interface ArenaProps {
  room: Room
  me?: string
  onReveal: () => void
}

export function Arena({ room, me, onReveal }: ArenaProps) {
  const [ref, { w: W, h: H }] = useBox()
  const rotation = useMotionValue(0)
  const reduceMotion = useReducedMotion()
  const controls = useRef<AnimationPlaybackControls | null>(null)
  const watchedLive = useRef(room.phase !== 'settled')
  const ticking = useRef(false)
  const [pointed, setPointed] = useState(() => nearestSeat(0, room.size))
  const [landed, setLanded] = useState(false)
  const onRevealRef = useRef(onReveal)

  const { size, phase } = room
  const winner = room.players.find((player) => player.isWinner) ?? null
  const winnerSeat = phase === 'settled' && winner ? winner.seat : null

  useEffect(() => {
    onRevealRef.current = onReveal
  })

  useMotionValueEvent(rotation, 'change', (value) => {
    const seat = nearestSeat(value, size)
    if (seat === pointed) return
    setPointed(seat)
    if (ticking.current) sfx.tick()
  })

  useEffect(() => {
    controls.current?.stop()
    const current = rotation.get()

    if (winnerSeat !== null) {
      if (landed) return
      const live = watchedLive.current && !reduceMotion
      const finish = () => {
        ticking.current = false
        setLanded(true)
        if (live) {
          if (winner?.address === me) sfx.win()
          else sfx.lose()
          crowd.react('cheer')
        }
        setTimeout(() => onRevealRef.current(), live ? 1400 : 300)
      }
      ticking.current = live
      const target = landingTarget(current, winnerSeat, size, live ? MIN_LANDING_TRAVEL : reduceMotion ? 0 : 360)
      controls.current = animate(rotation, target, {
        duration: live ? ((target - current) * 2) / SPIN_SPEED : reduceMotion ? 0 : 1.4,
        ease: live ? LANDING_EASE : [0.22, 1, 0.36, 1],
        onComplete: finish,
      })
      return
    }

    if (reduceMotion || phase === 'refunded') return

    if (phase === 'spinning') {
      ticking.current = true
      // A quadratic ease-in over 270 degrees ends at twice its average speed, which is exactly SPIN_SPEED.
      controls.current = animate(rotation, current + 270, {
        duration: 1,
        ease: 'easeIn',
        onComplete: () => {
          const from = rotation.get()
          controls.current = animate(rotation, from + 2000 * 360, { duration: (2000 * 360) / SPIN_SPEED, ease: 'linear' })
        },
      })
      return () => controls.current?.stop()
    }

    ticking.current = false
    controls.current = animate(rotation, current + 100 * 360, { duration: (100 * 360) / SCAN_SPEED, ease: 'linear' })
    return () => controls.current?.stop()
  }, [phase, winnerSeat, size, rotation, reduceMotion, landed, winner?.address, me])

  const seats = Array.from({ length: size }, (_, seat) => room.players.find((player) => player.seat === seat) ?? null)
  const charH = H * (CHARACTER_SCALE[size] ?? 0.15)
  const cx = W / 2
  const cy = H * 0.47
  const rx = W * (size >= 10 ? 0.41 : 0.37)
  const ry = H * 0.27
  const wheel = Math.min(W * 0.4, H * 0.3)
  const spots = seats.map((_, seat) => {
    const angle = (seatAngle(seat, size) * Math.PI) / 180
    return { x: cx + rx * Math.sin(angle), y: cy - ry * Math.cos(angle) }
  })
  const highlighted = landed ? winnerSeat : phase === 'spinning' || winnerSeat !== null ? pointed : null
  const onTv = landed && winner ? winner : seats[pointed]

  return (
    <div ref={ref} className="relative size-full overflow-hidden">
      {W > 0 && (
        <>
          {spots.map((spot, seat) => (
            <Podium key={seat} x={spot.x} y={spot.y} width={charH * 0.42} floor={H} lit={highlighted === seat} />
          ))}

          <Wheel x={cx} y={cy} size={wheel} rotation={rotation} />

          {spots.map((spot, seat) => {
            const player = seats[seat]
            if (!player) return <OpenSeat key={seat} x={spot.x} y={spot.y} height={charH} />
            return (
              <Character
                key={player.address}
                player={player}
                x={spot.x}
                y={spot.y}
                height={charH}
                state={landed ? (seat === winnerSeat ? 'winner' : 'loser') : highlighted === seat ? 'pointed' : 'idle'}
                mine={player.address === me && (!landed || seat === winnerSeat)}
              />
            )
          })}

          <TvHead x={cx} width={W * (size >= 10 ? 0.2 : 0.24)} player={onTv} flashing={landed} />
        </>
      )}
    </div>
  )
}

function Podium({ x, y, width, floor, lit }: { x: number; y: number; width: number; floor: number; lit: boolean }) {
  const top = y - width * 0.12
  return (
    <div
      className="pixelated absolute bg-no-repeat"
      style={{
        left: x - width / 2,
        top,
        width,
        height: Math.max(floor - top, (width * PODIUM.frameH) / PODIUM.frameW / 3),
        backgroundImage: `url(${art.podium})`,
        backgroundSize: `${width * 2}px 100%`,
        backgroundPosition: lit ? '100% 0' : '0 0',
      }}
    />
  )
}

function Wheel({ x, y, size, rotation }: { x: number; y: number; size: number; rotation: ReturnType<typeof useMotionValue<number>> }) {
  const ring = size * 1.16
  const k = ring / POINTER.w
  return (
    <>
      <img
        src={art.wheel}
        alt=""
        className="pixelated absolute animate-[spin_40s_linear_infinite_reverse]"
        style={{ left: x - size / 2, top: y - size / 2, width: size, height: size }}
      />
      <motion.img
        src={art.pointer}
        alt=""
        className="pixelated absolute"
        style={{
          left: x - POINTER.pivot.x * k,
          top: y - POINTER.pivot.y * k,
          width: POINTER.w * k,
          height: POINTER.h * k,
          originX: `${POINTER.pivot.x * k}px`,
          originY: `${POINTER.pivot.y * k}px`,
          rotate: rotation,
        }}
      />
    </>
  )
}

type CharacterState = 'idle' | 'pointed' | 'winner' | 'loser'

function Character({
  player,
  x,
  y,
  height,
  state,
  mine,
}: {
  player: Player
  x: number
  y: number
  height: number
  state: CharacterState
  mine: boolean
}) {
  const character = fighter(player.character)
  const pose = state === 'winner' ? character.win : character.idle
  const scale = height / character.idle.frameH
  const w = pose.frameW * scale
  const h = pose.frameH * scale
  const style = {
    left: x - w / 2,
    top: y - h + 2,
    width: w,
    height: h,
    backgroundImage: `url(${pose.src})`,
    imageRendering: 'auto',
    '--frames': 2,
    '--duration': state === 'winner' ? '0.45s' : '1.1s',
    filter:
      state === 'pointed' || state === 'winner'
        ? `drop-shadow(0 0 ${height * 0.08}px ${character.color}) brightness(1.15)`
        : state === 'loser'
          ? 'brightness(0.45) saturate(0.6)'
          : undefined,
  } as CSSProperties

  return (
    <>
      {state === 'winner' && (
        <motion.div
          className="pointer-events-none absolute top-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{
            left: x - height * 0.7,
            width: height * 1.4,
            height: y,
            background: `linear-gradient(to bottom, transparent, ${character.color}55)`,
            clipPath: 'polygon(40% 0, 60% 0, 100% 100%, 0 100%)',
          }}
        />
      )}
      <motion.div
        className="sprite absolute"
        style={style}
        initial={{ y: -height, opacity: 0 }}
        animate={{ y: state === 'winner' ? [0, -height * 0.12, 0] : 0, opacity: 1, scale: state === 'winner' ? 1.15 : 1 }}
        transition={
          state === 'winner'
            ? { y: { duration: 0.5, repeat: Infinity }, scale: { type: 'spring', stiffness: 300, damping: 12 } }
            : { type: 'spring', stiffness: 380, damping: 18 }
        }
      />
      {mine && (
        <motion.div
          className="pointer-events-none absolute flex -translate-x-1/2 flex-col items-center"
          style={{ left: x, top: y - h - height * 0.32 }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          <span className="bg-pink px-1 text-[10px] leading-4 font-bold whitespace-nowrap text-[#0a0812]">IT'S YOU</span>
          <span className="border-t-pink size-0 border-x-4 border-t-[5px] border-x-transparent" />
        </motion.div>
      )}
    </>
  )
}

function OpenSeat({ x, y, height }: { x: number; y: number; height: number }) {
  return (
    <span
      className="text-mint/40 absolute -translate-x-1/2 animate-pulse text-center leading-none font-bold"
      style={{ left: x, top: y - height * 0.45, fontSize: height * 0.3 }}
    >
      ?
    </span>
  )
}

function TvHead({ x, width, player, flashing }: { x: number; width: number; player: Player | null; flashing: boolean }) {
  const k = width / TV.frameW
  const height = TV.frameH * k
  const top = -height * 0.42
  const { screen } = TV
  const character = player && fighter(player.character)

  return (
    <div className="absolute z-10" style={{ left: x - width / 2, top, width, height }}>
      {character && (
        <div
          className={`absolute overflow-hidden bg-[#120f1f] ${flashing ? 'animate-[blink_0.5s_steps(2,jump-none)_6]' : ''}`}
          style={{ left: screen.x * k, top: screen.y * k, width: screen.w * k, height: screen.h * k }}
        >
          <img src={character.avatar} alt="" className="mx-auto h-full" />
        </div>
      )}
      <div
        className="absolute inset-0 bg-no-repeat"
        style={{ backgroundImage: `url(${art.tvHead})`, backgroundSize: '200% 100%', backgroundPosition: character ? '0 0' : '100% 0' }}
      />
      {player && (
        <p
          className="absolute left-1/2 -translate-x-1/2 bg-black/70 px-1 text-[10px] leading-4 font-bold whitespace-nowrap uppercase"
          style={{ top: height + 2, color: character?.color }}
        >
          {displayName(player.nickname, player.address)}
        </p>
      )}
    </div>
  )
}
