import { useState, type CSSProperties, type ReactNode } from 'react'
import { sfx } from '../arcade/fx'
import { art, manifest, type Rect } from './art'

const BUTTON_W = 84
const JOYSTICK_W = 78

export type CabinetButton = 'menu' | 'wallet' | 'faq'
const BUTTONS: CabinetButton[] = ['menu', 'wallet', 'faq']

export type CabinetVariant = 'desktop' | 'mobile'

interface CabinetSpec {
  w: number
  h: number
  screen: Rect
  holes: Rect[]
  marqueeSlot: Rect
}

export const CABINETS: Record<CabinetVariant, CabinetSpec & { panelBottom: number }> = {
  desktop: withPanel(manifest['cabinet-desktop']),
  mobile: withPanel(manifest['cabinet-mobile']),
}

function withPanel(spec: CabinetSpec) {
  return { ...spec, panelBottom: Math.max(...spec.holes.map((hole) => hole.y + hole.h)) + 12 }
}

interface CabinetProps {
  variant: CabinetVariant
  children?: ReactNode
  onButton?: (button: CabinetButton) => void
}

export function Cabinet({ variant, children, onButton }: CabinetProps) {
  const { w, h, screen, holes, marqueeSlot: slot } = CABINETS[variant]
  const buttonHoles = holes.slice(0, -1)
  const stickHole = holes[holes.length - 1]

  return (
    <div className="relative" style={{ width: w, height: h }}>
      <div
        className="absolute overflow-hidden bg-[#0a0812]"
        style={{ left: screen.x - 4, top: screen.y - 4, width: screen.w + 8, height: screen.h + 8 }}
      >
        <div className="absolute inset-1">{children}</div>
        <div className="crt pointer-events-none absolute inset-0" />
      </div>

      <img src={art.cabinet[variant]} alt="" className="pixelated pointer-events-none absolute inset-0 size-full" />

      <div className="marquee-glow pointer-events-none absolute grid place-items-center" style={rectStyle(slot, 8)}>
        <img src={art.marquee} alt="Fransix Games" className="pixelated max-h-full max-w-full" />
      </div>

      <Joystick hole={stickHole} />
      {buttonHoles.slice(0, BUTTONS.length).map((hole, i) => (
        <ArcadeButton key={BUTTONS[i]} hole={hole} index={i} label={BUTTONS[i]} onPress={() => onButton?.(BUTTONS[i])} />
      ))}
    </div>
  )
}

function rectStyle(rect: Rect, inset = 0): CSSProperties {
  return { left: rect.x + inset, top: rect.y + inset, width: rect.w - inset * 2, height: rect.h - inset * 2 }
}

function frameStyle(src: string, frames: number, frame: number): CSSProperties {
  return {
    backgroundImage: `url(${src})`,
    backgroundSize: `${frames * 100}% 100%`,
    backgroundPosition: `${(frame / (frames - 1)) * 100}% 0`,
  }
}

function ArcadeButton({ hole, index, label, onPress }: { hole: Rect; index: number; label: string; onPress: () => void }) {
  const [down, setDown] = useState(false)
  const height = (BUTTON_W * manifest.buttons.frameH) / manifest.buttons.frameW

  return (
    <button
      type="button"
      aria-label={label}
      className="pixelated absolute bg-no-repeat outline-offset-0"
      style={{
        left: hole.x + hole.w / 2 - BUTTON_W / 2,
        top: hole.y + hole.h - height + 12,
        width: BUTTON_W,
        height,
        ...frameStyle(art.buttons, manifest.buttons.frames, index * 2 + (down ? 1 : 0)),
      }}
      onPointerDown={() => {
        setDown(true)
        sfx.press()
      }}
      onPointerUp={() => setDown(false)}
      onPointerLeave={() => setDown(false)}
      onClick={onPress}
    />
  )
}

function Joystick({ hole }: { hole: Rect }) {
  const [tilt, setTilt] = useState(0)
  const height = (JOYSTICK_W * manifest.joystick.frameH) / manifest.joystick.frameW

  return (
    <div
      className="pixelated absolute bg-no-repeat"
      style={{
        left: hole.x + hole.w / 2 - JOYSTICK_W / 2,
        top: hole.y + hole.h - height + 14,
        width: JOYSTICK_W,
        height,
        ...frameStyle(art.joystick, manifest.joystick.frames, tilt),
      }}
      onPointerEnter={() => setTilt(1)}
      onPointerLeave={() => setTilt(0)}
      onPointerDown={() => {
        setTilt(2)
        sfx.move()
      }}
      onPointerUp={() => setTilt(1)}
    />
  )
}
