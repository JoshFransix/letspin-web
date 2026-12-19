import { art } from './art'
import { ArcadeScene } from './ArcadeScene'

export function ArcadePreview() {
  return <ArcadeScene screen={<img src={art.screenInterior} alt="" className="pixelated size-full object-cover" />} />
}
