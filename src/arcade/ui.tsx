import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'
import { art, manifest } from '../scene/art'
import { sfx } from './fx'

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: 'solid' | 'line' | 'danger'
  size?: 'md' | 'lg'
}

export function PixelButton({ tone = 'line', size = 'md', className = '', type = 'button', onPointerDown, ...props }: PixelButtonProps) {
  return (
    <button
      type={type}
      className={`pixel-btn pixel-btn-${tone} pixel-btn-${size} ${className}`}
      onPointerDown={(event) => {
        sfx.click()
        onPointerDown?.(event)
      }}
      {...props}
    />
  )
}

// Nine-slice frame cut from the generated panel art.
export function Panel({ children, className = '', thickness = 6 }: { children: ReactNode; className?: string; thickness?: number }) {
  const style: CSSProperties = {
    borderStyle: 'solid',
    borderWidth: thickness,
    borderImage: `url(${art.panel}) ${manifest.panel.border} fill / ${thickness}px stretch`,
    imageRendering: 'pixelated',
  }
  return (
    <div className={className} style={style}>
      {children}
    </div>
  )
}

export function ScreenTitle({ children, kicker }: { children: ReactNode; kicker?: ReactNode }) {
  return (
    <header className="text-center">
      {kicker && <p className="text-mint/70 text-[12px] tracking-[0.2em] uppercase">{kicker}</p>}
      <h1 className="text-[22px] leading-tight font-bold text-white uppercase">{children}</h1>
    </header>
  )
}

export function Blink({ children }: { children: ReactNode }) {
  return <span className="animate-[blink_1s_steps(2,jump-none)_infinite]">{children}</span>
}

export function Segments({ filled, total }: { filled: number; total: number }) {
  return (
    <div className="border-mint relative flex h-7 gap-[3px] border-2 bg-black/60 p-[3px]">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`flex-1 transition-colors duration-300 ${i < filled ? 'bg-mint' : 'bg-mint/10'}`} />
      ))}
      <span className="absolute inset-0 grid place-items-center text-[15px] font-bold text-white [text-shadow:0_0_4px_#000,0_0_2px_#000]">
        {filled}/{total}
      </span>
    </div>
  )
}
