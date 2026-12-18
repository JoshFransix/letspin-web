import { motion } from 'motion/react'
import { useState } from 'react'

const COLORS = ['#ff4fd8', '#ffb020', '#3ec8ff', '#3cf08a', '#ffffff']

export function WinBurst({ pieces = 28 }: { pieces?: number }) {
  const [particles] = useState(() =>
    Array.from({ length: pieces }, (_, i) => {
        const angle = (i / pieces) * Math.PI * 2 + Math.random() * 0.4
        const distance = 120 + Math.random() * 160
        return {
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance * 0.8 - 40,
          rotate: Math.random() * 540 - 270,
          color: COLORS[i % COLORS.length],
          size: 5 + Math.random() * 6,
          delay: Math.random() * 0.12,
        }
      }),
  )

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {particles.map((particle, i) => (
        <motion.span
          key={i}
          className="absolute rounded-[2px]"
          style={{ width: particle.size, height: particle.size * 0.6, background: particle.color }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
          animate={{ x: particle.x, y: [0, particle.y, particle.y + 140], opacity: [1, 1, 0], rotate: particle.rotate, scale: 1 }}
          transition={{ duration: 1.6, delay: particle.delay, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  )
}
