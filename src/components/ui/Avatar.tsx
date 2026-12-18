import { character } from '../../game/characters'

interface AvatarProps {
  characterId: number
  size?: number
  className?: string
}

export function Avatar({ characterId, size = 40, className = '' }: AvatarProps) {
  const { avatar, name, color } = character(characterId)
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-xl ${className}`}
      style={{ width: size, height: size, boxShadow: `0 0 0 1.5px ${color}66, 0 6px 18px -6px ${color}` }}
    >
      <img src={avatar} alt={name} className="pixelated h-full w-full object-cover" draggable={false} />
    </span>
  )
}
