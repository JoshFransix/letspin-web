import { motion } from 'motion/react'
import { CHARACTERS } from '../game/characters'
import { Sprite } from './ui/Sprite'

interface CharacterPickerProps {
  value: number
  onChange: (id: number) => void
  taken?: number[]
}

export function CharacterPicker({ value, onChange, taken = [] }: CharacterPickerProps) {
  return (
    <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label="Character">
      {CHARACTERS.map((option) => {
        const selected = option.id === value
        return (
          <button
            key={option.id}
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.id)}
            className="group relative flex h-28 flex-col items-center justify-end rounded-2xl pb-2 outline-none sm:h-32"
          >
            {selected && (
              <motion.span
                layoutId="character-highlight"
                className="absolute inset-0 rounded-2xl"
                style={{
                  background: `radial-gradient(circle at 50% 70%, ${option.color}40, transparent 70%)`,
                  boxShadow: `inset 0 0 0 1.5px ${option.color}`,
                }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="absolute inset-0 rounded-2xl bg-white/0 transition group-hover:bg-white/[0.04]" />
            <motion.span
              animate={{ y: selected ? -4 : 0, scale: selected ? 1.08 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="relative"
            >
              <Sprite strip={option.idle} scale={2} paused={!selected} className="transition group-hover:[animation-play-state:running]" />
            </motion.span>
            <span
              className={`relative mt-1.5 text-[10px] font-medium whitespace-nowrap sm:text-[11px] ${selected ? 'text-white' : 'text-muted'}`}
            >
              {option.name}
            </span>
            {taken.includes(option.id) && (
              <span
                className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-white/40"
                title="Someone in this room picked it too"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
