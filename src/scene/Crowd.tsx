import { art, manifest } from './art'
import { BACKDROP } from './Backdrop'

const ROWS = {
  back: [{ src: art.crowd.back, h: manifest['crowd-back'].h, lift: 30, className: 'crowd-sway brightness-75' }],
  front: [
    { src: art.crowd.mid, h: manifest['crowd-mid'].h, lift: -25, className: 'crowd-sway [animation-delay:-1.1s]' },
    { src: art.crowd.front, h: manifest['crowd-front'].h, lift: -55, className: 'crowd-bob' },
  ],
}

export function Crowd({ layer, width }: { layer: keyof typeof ROWS; width: number }) {
  return (
    <div className="absolute top-0 left-0" style={{ width, height: BACKDROP.height }}>
      {ROWS[layer].map((row) => (
        <div
          key={row.src}
          className={`pixelated absolute -inset-x-3 bg-repeat-x ${row.className}`}
          style={{
            bottom: row.lift,
            height: row.h,
            backgroundImage: `url(${row.src})`,
            backgroundSize: `auto ${row.h}px`,
            backgroundPosition: 'center bottom',
          }}
        />
      ))}
    </div>
  )
}
