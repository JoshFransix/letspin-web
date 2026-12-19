import type { ReactNode } from 'react'
import { Backdrop, BACKDROP } from './Backdrop'
import { Cabinet, CABINET_SIZE, type CabinetButton } from './Cabinet'
import { Crowd } from './Crowd'
import { useViewport } from './useViewport'

interface ArcadeSceneProps {
  screen?: ReactNode
  onButton?: (button: CabinetButton) => void
}

// The backdrop covers the viewport anchored to the bottom. The cabinet is sized from its screen and
// placed so the control panel clears the front crowd, while the marquee stays in view.
function layout(w: number, h: number) {
  const cover = Math.max(w / BACKDROP.width, h / BACKDROP.height)
  const backdrop = { x: (w - BACKDROP.width * cover) / 2, y: h - BACKDROP.height * cover, scale: cover }
  const crowd = { ...backdrop, y: backdrop.y + (w < h ? h * 0.07 : 0) }

  const { screen, panelBottom, marqueeTop } = CABINET_SIZE
  const scale = Math.min((h * 0.44) / screen.h, (w * 0.84) / screen.w)
  const cabinet = {
    x: w / 2 - (screen.x + screen.w / 2) * scale,
    y: Math.max(h * 0.8 - panelBottom * scale, h * 0.015 - marqueeTop * scale),
    scale,
  }
  return { backdrop, crowd, cabinet }
}

const place = ({ x, y, scale }: { x: number; y: number; scale: number }) => ({
  transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
  transformOrigin: '0 0',
})

export function ArcadeScene({ screen, onButton }: ArcadeSceneProps) {
  const { w, h } = useViewport()
  const { backdrop, crowd, cabinet } = layout(w, h)

  return (
    <div className="bg-ink fixed inset-0 overflow-hidden select-none">
      <div className="absolute top-0 left-0" style={place(backdrop)}>
        <Backdrop />
      </div>
      <div className="absolute top-0 left-0" style={place(crowd)}>
        <Crowd layer="back" />
      </div>
      <div className="absolute top-0 left-0" style={place(cabinet)}>
        <Cabinet onButton={onButton}>{screen}</Cabinet>
      </div>
      <div className="pointer-events-none absolute top-0 left-0" style={place(crowd)}>
        <Crowd layer="front" />
      </div>
    </div>
  )
}
