import type { CSSProperties } from 'react'
import { art, manifest } from './art'

const { w: WIDTH, h: HEIGHT } = manifest.sky
const FAN_RING = 205 / 275

const HAZE = [
  { top: 60, duration: 140, opacity: 0.35 },
  { top: 170, duration: 110, opacity: 0.28 },
  { top: 260, duration: 170, opacity: 0.22 },
  { top: 340, duration: 125, opacity: 0.3 },
]

export const BACKDROP = { width: WIDTH, height: HEIGHT }

export function Backdrop() {
  return (
    <div className="absolute inset-0" style={{ width: WIDTH, height: HEIGHT }}>
      <img src={art.sky} alt="" className="pixelated absolute inset-0 size-full" />
      {HAZE.map((band, i) => (
        <div
          key={band.top}
          className="haze absolute left-0 mix-blend-screen"
          style={
            {
              top: band.top,
              width: WIDTH * 2,
              height: manifest[`haze-${i + 1}` as 'haze-1'].h,
              opacity: band.opacity,
              backgroundImage: `url(${art.haze[i]})`,
              '--duration': `${band.duration}s`,
              animationDirection: i % 2 ? 'reverse' : 'normal',
            } as CSSProperties
          }
        />
      ))}
      <img src={art.cityMid} alt="" className="pixelated parallax-far absolute inset-0 size-full" />
      <div className="parallax-near absolute inset-0">
        <img src={art.cityNear} alt="" className="pixelated absolute inset-0 size-full" />
        {manifest.fans.map((hole, i) => {
          const size = hole.d / FAN_RING
          return (
            <div
              key={hole.x}
              className="absolute overflow-hidden rounded-full"
              style={{ left: hole.x - hole.d / 2, top: hole.y - hole.d / 2, width: hole.d, height: hole.d }}
            >
              <div
                className="sprite absolute"
                style={
                  {
                    left: (hole.d - size) / 2,
                    top: (hole.d - size) / 2,
                    width: size,
                    height: size,
                    backgroundImage: `url(${art.fan})`,
                    '--frames': manifest.fan.frames,
                    '--duration': `${0.32 + i * 0.07}s`,
                  } as CSSProperties
                }
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
