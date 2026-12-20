import type { ReactNode } from 'react'
import { Backdrop, BACKDROP } from './Backdrop'
import { Cabinet, CABINETS, type CabinetButton, type CabinetVariant } from './Cabinet'
import { Crowd } from './Crowd'
import { useViewport } from './useViewport'

interface ArcadeSceneProps {
  screen?: ReactNode
  aside?: ReactNode
  onButton?: (button: CabinetButton) => void
}

// The backdrop covers the viewport anchored to the bottom. The cabinet is sized from its screen and
// placed so the control panel clears the front crowd, while the marquee stays in view.
function layout(w: number, h: number) {
  const cover = Math.max(w / BACKDROP.width, h / BACKDROP.height)
  const backdrop = { x: (w - BACKDROP.width * cover) / 2, y: h - BACKDROP.height * cover, scale: cover }
  const portrait = isPortrait(w, h)
  const crowdScale = h / BACKDROP.height
  const crowd = { x: 0, y: portrait ? h * 0.04 : 0, scale: crowdScale, width: w / crowdScale }

  const variant = portrait ? 'mobile' : 'desktop'
  const { screen, panelBottom } = CABINETS[variant]
  const top = h * 0.01
  const bottom = h * 0.87
  const scale = Math.min((h * 0.58) / screen.h, (bottom - top) / panelBottom, (w * 0.88) / screen.w)
  const cabinet = {
    x: w / 2 - (screen.x + screen.w / 2) * scale,
    y: Math.max(bottom - panelBottom * scale, top),
    scale,
  }
  return { variant, backdrop, crowd, cabinet } as const
}

const isPortrait = (w: number, h: number) => w < h * 0.9

export function useArcadeVariant(): CabinetVariant {
  const { w, h } = useViewport()
  return isPortrait(w, h) ? 'mobile' : 'desktop'
}

const place = ({ x, y, scale }: { x: number; y: number; scale: number }) => ({
  transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
  transformOrigin: '0 0',
})

export function ArcadeScene({ screen, aside, onButton }: ArcadeSceneProps) {
  const { w, h } = useViewport()
  const { variant, backdrop, crowd, cabinet } = layout(w, h)

  return (
    <div className="bg-ink fixed inset-0 overflow-hidden select-none">
      <div className="absolute top-0 left-0" style={place(backdrop)}>
        <Backdrop />
      </div>
      <div className="absolute top-0 left-0" style={place(crowd)}>
        <Crowd layer="back" width={crowd.width} />
      </div>
      <div className="absolute top-0 left-0" style={place(cabinet)}>
        <Cabinet variant={variant} onButton={onButton}>
          {screen}
        </Cabinet>
      </div>
      <div className="pointer-events-none absolute top-0 left-0" style={place(crowd)}>
        <Crowd layer="front" width={crowd.width} />
      </div>
      {aside && variant === 'desktop' && (
        <div className="absolute top-1/2 left-4 z-10 -translate-y-1/2 xl:left-6" style={{ zoom: Math.min(1.2, Math.max(0.75, h / 900)) }}>
          {aside}
        </div>
      )}
    </div>
  )
}
