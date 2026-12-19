import { art, manifest } from './art'
import { BACKDROP } from './Backdrop'

const ROWS = [
  { src: art.crowd.back, h: manifest['crowd-back'].h, lift: 70, className: 'crowd-sway brightness-75' },
  { src: art.crowd.mid, h: manifest['crowd-mid'].h, lift: 34, className: 'crowd-sway [animation-delay:-1.1s]' },
  { src: art.crowd.front, h: manifest['crowd-front'].h, lift: 0, className: 'crowd-bob' },
]

export function Crowd() {
  return (
    <div className="absolute inset-0" style={{ width: BACKDROP.width, height: BACKDROP.height }}>
      {ROWS.map((row) => (
        <img
          key={row.src}
          src={row.src}
          alt=""
          className={`pixelated absolute left-0 w-full ${row.className}`}
          style={{ bottom: row.lift - 8, height: row.h }}
        />
      ))}
    </div>
  )
}
