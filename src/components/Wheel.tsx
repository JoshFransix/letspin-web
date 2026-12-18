import { animate, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from 'motion/react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { character } from '../game/characters'
import type { Player, RoomPhase } from '../lib/api'

const RADIUS = 92
const SPIN_SPEED = 540
const MIN_LANDING_TRAVEL = 3.5 * 360
// The curve's opening slope is 2, so a landing that lasts travel * 2 / SPIN_SPEED seconds starts at exactly SPIN_SPEED.
const LANDING_EASE = [0.3, 0.6, 0.25, 1] as const

interface WheelProps {
  size: number
  players: Player[]
  phase: RoomPhase
  winnerSeat: number | null
  highlightSeat?: number | null
  onLanded?: () => void
  children?: ReactNode
}

function point(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180
  return [radius * Math.sin(rad), -radius * Math.cos(rad)] as const
}

function slicePath(start: number, end: number) {
  const [x0, y0] = point(start, RADIUS)
  const [x1, y1] = point(end, RADIUS)
  const large = end - start > 180 ? 1 : 0
  return `M0 0 L${x0} ${y0} A${RADIUS} ${RADIUS} 0 ${large} 1 ${x1} ${y1}Z`
}

function landingTarget(current: number, seat: number, size: number, minTravel: number) {
  const slice = 360 / size
  const jitter = (Math.random() - 0.5) * slice * 0.5
  const aligned = -((seat + 0.5) * slice + jitter)
  const base = current + minTravel
  return base + ((((aligned - base) % 360) + 360) % 360)
}

export function Wheel({ size, players, phase, winnerSeat, highlightSeat, onLanded, children }: WheelProps) {
  const id = useId()
  const rotation = useMotionValue(0)
  const reduceMotion = useReducedMotion()
  const controls = useRef<AnimationPlaybackControls | null>(null)
  const watchedLive = useRef(phase !== 'settled')
  const [landed, setLanded] = useState(false)
  const onLandedRef = useRef(onLanded)

  useEffect(() => {
    onLandedRef.current = onLanded
  })

  useEffect(() => {
    controls.current?.stop()
    const current = rotation.get()

    if (phase === 'settled' && winnerSeat !== null) {
      if (landed) return
      const finish = () => {
        setLanded(true)
        onLandedRef.current?.()
      }
      if (reduceMotion || !watchedLive.current) {
        const target = landingTarget(current, winnerSeat, size, reduceMotion ? 0 : 360)
        controls.current = animate(rotation, target, {
          duration: reduceMotion ? 0 : 1.4,
          ease: [0.22, 1, 0.36, 1],
          onComplete: finish,
        })
        return
      }
      const target = landingTarget(current, winnerSeat, size, MIN_LANDING_TRAVEL)
      controls.current = animate(rotation, target, {
        duration: ((target - current) * 2) / SPIN_SPEED,
        ease: LANDING_EASE,
        onComplete: finish,
      })
      return
    }

    if (reduceMotion) return
    const speed = phase === 'spinning' ? SPIN_SPEED : 6
    const turns = phase === 'spinning' ? 2000 : 50
    controls.current = animate(rotation, current + turns * 360, { duration: (turns * 360) / speed, ease: 'linear' })
    return () => controls.current?.stop()
  }, [phase, winnerSeat, size, rotation, reduceMotion, landed])

  const slice = 360 / size
  const seats = Array.from({ length: size }, (_, seat) => players.find((player) => player.seat === seat))
  const avatarSize = size <= 2 ? 46 : size <= 3 ? 40 : size <= 5 ? 32 : 20
  const settled = landed && winnerSeat !== null

  return (
    <div className="relative aspect-square w-full">
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgb(255_79_216/0.25),transparent_70%)] blur-2xl" />
      <svg viewBox="-100 -108 200 216" className="relative h-full w-full overflow-visible">
        <defs>
          <radialGradient id={`${id}-shade`}>
            <stop offset="35%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
          </radialGradient>
          <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff4fd8" />
            <stop offset="1" stopColor="#ffb020" />
          </linearGradient>
          <clipPath id={`${id}-avatar`}>
            <rect x={-avatarSize / 2} y={-avatarSize / 2} width={avatarSize} height={avatarSize} rx={avatarSize * 0.22} />
          </clipPath>
        </defs>

        <circle r={RADIUS + 5} fill="#0d0a18" stroke={`url(#${id}-rim)`} strokeWidth="2.5" />

        <motion.g style={{ rotate: rotation }}>
          {seats.map((player, seat) => {
            const start = seat * slice
            const mid = start + slice / 2
            const isWinner = settled && seat === winnerSeat
            const dimmed = settled && !isWinner
            const color = player ? character(player.character).color : undefined
            return (
              <g key={seat} style={{ opacity: dimmed ? 0.3 : 1, transition: 'opacity 600ms ease' }}>
                <path
                  d={size === 1 ? '' : slicePath(start, start + slice)}
                  fill={color ?? 'rgb(255 255 255 / 0.03)'}
                  fillOpacity={player ? 0.85 : 1}
                  stroke={isWinner ? '#fff' : '#0d0a18'}
                  strokeWidth={isWinner ? 2 : 1.5}
                  strokeDasharray={player ? undefined : '3 3'}
                />
                {player ? (
                  <g transform={`rotate(${mid}) translate(0 ${-RADIUS * 0.64})`}>
                    <image
                      href={character(player.character).avatar}
                      x={-avatarSize / 2}
                      y={-avatarSize / 2}
                      width={avatarSize}
                      height={avatarSize}
                      clipPath={`url(#${id}-avatar)`}
                      preserveAspectRatio="xMidYMid slice"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    {highlightSeat === seat && (
                      <rect
                        x={-avatarSize / 2 - 2}
                        y={-avatarSize / 2 - 2}
                        width={avatarSize + 4}
                        height={avatarSize + 4}
                        rx={avatarSize * 0.26}
                        fill="none"
                        stroke="#fff"
                        strokeWidth="1.5"
                      />
                    )}
                  </g>
                ) : (
                  <text
                    transform={`rotate(${mid}) translate(0 ${-RADIUS * 0.64}) rotate(${-mid})`}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-white/25 font-mono"
                    fontSize={size >= 10 ? 6 : 8}
                  >
                    open
                  </text>
                )}
              </g>
            )
          })}
          <circle r={RADIUS} fill={`url(#${id}-shade)`} pointerEvents="none" />
          {Array.from({ length: size * 2 }, (_, i) => {
            const [x, y] = point((i * slice) / 2, RADIUS + 2.6)
            return <circle key={i} cx={x} cy={y} r="1.1" fill={i % 2 ? '#ffb020' : '#ff4fd8'} />
          })}
        </motion.g>

        <circle r="27" fill="#0d0a18" stroke="rgb(255 255 255 / 0.12)" />
        <g transform="translate(0 -104)">
          <motion.path
            d="M0 18 L-8 0 L8 0Z"
            fill="#fff"
            stroke="#0d0a18"
            strokeWidth="2"
            strokeLinejoin="round"
            animate={settled ? { rotate: [0, -14, 8, -3, 0] } : { rotate: 0 }}
            transition={{ duration: 0.7 }}
            style={{ originX: 0.5, originY: 0 }}
          />
        </g>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-[24%] w-[24%] items-center justify-center text-center">{children}</div>
      </div>
    </div>
  )
}
