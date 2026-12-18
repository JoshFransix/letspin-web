import { Link } from 'react-router'
import { Button } from '../components/ui/Button'
import { Sprite } from '../components/ui/Sprite'
import { CHARACTERS } from '../game/characters'

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <Sprite strip={CHARACTERS[1].idle} scale={4} />
      <h1 className="font-display mt-6 text-3xl font-bold">Nothing on this square</h1>
      <Link to="/" className="mt-6">
        <Button variant="glass">Back to the lobby</Button>
      </Link>
    </div>
  )
}
