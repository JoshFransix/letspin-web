import { art, manifest } from './art'
import { BACKDROP } from './Backdrop'

const ROWS = {
  back: [{ src: art.crowd.back, h: manifest['crowd-back'].h, lift: 52, className: 'crowd-sway brightness-75' }],
  front: [
    { src: art.crowd.mid, h: manifest['crowd-mid'].h, lift: 22, className: 'crowd-sway [animation-delay:-1.1s]' },
    { src: art.crowd.front, h: manifest['crowd-front'].h, lift: -10, className: 'crowd-bob' },
  ],
}

export function Crowd({ layer }: { layer: keyof typeof ROWS }) {
  return (
    <div className="absolute inset-0" style={{ width: BACKDROP.width, height: BACKDROP.height }}>
      {ROWS[layer].map((row) => (
        <img
          key={row.src}
          src={row.src}
          alt=""
          className={`pixelated absolute left-0 w-full ${row.className}`}
          style={{ bottom: row.lift, height: row.h }}
        />
      ))}
    </div>
  )
}
