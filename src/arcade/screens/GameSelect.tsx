import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState, type CSSProperties } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { art, manifest } from '../../scene/art'
import { sfx } from '../fx'
import { GAMES, type ArcadeGame } from '../games'
import { Icon } from '../Icon'

const WINDOW = manifest['game-window']
const PLAY = manifest['play-button']

export function GameSelect() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const index = Math.max(
    0,
    GAMES.findIndex((game) => game.slug === (params.get('game') ?? 'letspin')),
  )
  const [direction, setDirection] = useState(1)
  const game = GAMES[index]

  function go(step: number) {
    sfx.move()
    const next = GAMES[(index + step + GAMES.length) % GAMES.length]
    setDirection(step)
    setParams(next.slug === 'letspin' ? {} : { game: next.slug }, { replace: true })
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') go(-1)
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'Enter' && !game.locked) start()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function start() {
    sfx.start()
    navigate('/play')
  }

  return (
    <div className="flex h-full flex-col items-center">
      <div className="relative flex w-full flex-1 items-center justify-center">
        <Arrow side="left" onClick={() => go(-1)} />
        <div className="relative h-full max-h-[330px] w-[72%]">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={game.slug}
              custom={direction}
              initial={{ x: `${direction * 110}%`, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: `${direction * -110}%`, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className="absolute inset-0 grid place-items-center"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => Math.abs(info.offset.x) > 50 && go(info.offset.x < 0 ? 1 : -1)}
            >
              <GameWindow game={game} />
            </motion.div>
          </AnimatePresence>
        </div>
        <Arrow side="right" onClick={() => go(1)} />
      </div>

      <p className="text-mint/80 mt-2 min-h-[30px] px-4 text-center text-[13px] leading-snug">{game.tagline}</p>

      <PlayButton disabled={game.locked} onClick={start} />

      <div className="mt-2 flex gap-2">
        {GAMES.map((item, i) => (
          <span key={item.slug} className={`size-2 ${i === index ? 'bg-mint' : 'bg-mint/25'}`} />
        ))}
      </div>
    </div>
  )
}

function GameWindow({ game }: { game: ArcadeGame }) {
  const { screen, label } = WINDOW
  const pct = (value: number, of: number) => `${(value / of) * 100}%`
  const cover = art.covers[game.slug]

  return (
    <div className="relative h-full" style={{ aspectRatio: `${WINDOW.w} / ${WINDOW.h}` }}>
      <div
        className="absolute overflow-hidden bg-[#120f1f]"
        style={{
          left: pct(screen.x, WINDOW.w),
          top: pct(screen.y, WINDOW.h),
          width: pct(screen.w, WINDOW.w),
          height: pct(screen.h, WINDOW.h),
        }}
      >
        {cover ? (
          <img src={cover} alt="" className={`pixelated size-full object-cover ${game.locked ? 'brightness-[0.45] saturate-50' : ''}`} />
        ) : (
          <div className="text-mint/30 grid size-full place-items-center">
            <Icon name="games" size={56} />
          </div>
        )}
      </div>
      <img src={art.gameWindow} alt="" className="pixelated pointer-events-none absolute inset-0 size-full" />
      {game.locked && <img src={art.lockedTape} alt="" className="pixelated pointer-events-none absolute inset-[4%] size-[92%]" />}
      <div
        className="absolute grid place-items-center text-center"
        style={{ left: pct(label.x, WINDOW.w), top: pct(label.y, WINDOW.h), width: pct(label.w, WINDOW.w), height: pct(label.h, WINDOW.h) }}
      >
        <span className={`text-[14px] leading-none font-bold uppercase ${game.locked ? 'text-mint/50' : 'text-mint'}`}>{game.title}</span>
      </div>
    </div>
  )
}

function Arrow({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={side === 'left' ? 'Previous game' : 'Next game'}
      onClick={onClick}
      className="text-mint absolute top-1/2 z-10 -translate-y-1/2 p-1 transition-transform hover:scale-110 hover:text-white active:scale-90"
      style={{ [side]: 0 }}
    >
      <Icon name="back" size={26} flip={side === 'right'} />
    </button>
  )
}

function PlayButton({ disabled, onClick }: { disabled: boolean; onClick: () => void }) {
  const [down, setDown] = useState(false)
  const width = 150
  const style: CSSProperties = {
    width,
    height: (width * PLAY.frameH) / PLAY.frameW,
    backgroundImage: `url(${art.playButton})`,
    backgroundSize: '100% 200%',
    backgroundPosition: down ? '0 100%' : '0 0',
  }
  return (
    <button
      type="button"
      aria-label={disabled ? 'Locked' : 'Play'}
      disabled={disabled}
      onClick={onClick}
      onPointerDown={() => setDown(true)}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => setDown(false)}
      className="pixelated mt-1 bg-no-repeat transition-[filter] hover:brightness-110 disabled:brightness-50 disabled:grayscale"
      style={style}
    />
  )
}
