import { useEffect, useState } from 'react'
import { crowd, type Reaction } from '../arcade/fx'
import { art, manifest } from './art'
import { BACKDROP } from './Backdrop'

const ROWS = {
  back: [{ src: art.crowd.back, h: manifest['crowd-back'].h, lift: 30, delay: 0.12, className: 'crowd-sway brightness-75' }],
  front: [
    { src: art.crowd.mid, h: manifest['crowd-mid'].h, lift: -25, delay: 0.06, className: 'crowd-sway [animation-delay:-1.1s]' },
    { src: art.crowd.front, h: manifest['crowd-front'].h, lift: -55, delay: 0, className: 'crowd-bob' },
  ],
}

const DURATION: Record<Reaction, number> = { cheer: 2600, hype: 1200, groan: 1400 }

function useReaction() {
  const [reaction, setReaction] = useState<{ kind: Reaction; id: number } | null>(null)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const off = crowd.subscribe((kind) => {
      clearTimeout(timer)
      setReaction({ kind, id: Date.now() })
      timer = setTimeout(() => setReaction(null), DURATION[kind])
    })
    return () => {
      off()
      clearTimeout(timer)
    }
  }, [])
  return reaction
}

export function Crowd({ layer, width }: { layer: keyof typeof ROWS; width: number }) {
  const reaction = useReaction()

  return (
    <div className="absolute top-0 left-0" style={{ width, height: BACKDROP.height }}>
      {ROWS[layer].map((row) => (
        <div
          key={`${row.src}-${reaction?.id ?? 0}`}
          className={`absolute -inset-x-3 ${reaction ? `crowd-${reaction.kind}` : ''}`}
          style={{ bottom: row.lift, height: row.h, animationDelay: `${row.delay}s` }}
        >
          <div
            className={`pixelated absolute inset-0 bg-repeat-x ${row.className}`}
            style={{ backgroundImage: `url(${row.src})`, backgroundSize: `auto ${row.h}px`, backgroundPosition: 'center bottom' }}
          />
        </div>
      ))}
    </div>
  )
}
