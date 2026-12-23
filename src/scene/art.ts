import buttons from '../assets/scene/buttons.webp'
import cabinetDesktop from '../assets/scene/cabinet-desktop.webp'
import cabinetMobile from '../assets/scene/cabinet-mobile.webp'
import cityMid from '../assets/scene/city-mid.webp'
import cityNear from '../assets/scene/city-near.webp'
import crowdBack from '../assets/scene/crowd-back.webp'
import crowdFront from '../assets/scene/crowd-front.webp'
import crowdMid from '../assets/scene/crowd-mid.webp'
import fan from '../assets/scene/fan.webp'
import gameWindow from '../assets/scene/game-window.webp'
import haze1 from '../assets/scene/haze-1.webp'
import haze2 from '../assets/scene/haze-2.webp'
import haze3 from '../assets/scene/haze-3.webp'
import haze4 from '../assets/scene/haze-4.webp'
import joystick from '../assets/scene/joystick.webp'
import lockedTape from '../assets/scene/locked-tape.webp'
import manifest from '../assets/scene/manifest.json'
import marquee from '../assets/scene/marquee.webp'
import panel from '../assets/scene/panel.webp'
import playButton from '../assets/scene/play-button.webp'
import podium from '../assets/scene/podium.webp'
import pointer from '../assets/scene/pointer.webp'
import screenInterior from '../assets/scene/screen-interior.webp'
import sky from '../assets/scene/sky.webp'
import tvHead from '../assets/scene/tv-head.webp'
import wheel from '../assets/scene/wheel.webp'

const byName = (files: Record<string, string>, prefix: string) =>
  Object.fromEntries(
    Object.entries(files).map(([file, url]) => [file.slice(file.lastIndexOf(prefix) + prefix.length, file.lastIndexOf('.')), url]),
  )

const icons = byName(
  import.meta.glob<string>(['../assets/scene/icon-*.webp', '../assets/icons/icon-*.svg'], { eager: true, import: 'default' }),
  'icon-',
)
const covers = byName(import.meta.glob<string>('../assets/scene/cover-*.webp', { eager: true, import: 'default' }), 'cover-')

export const art = {
  sky,
  cityMid,
  cityNear,
  fan,
  haze: [haze1, haze2, haze3, haze4],
  crowd: { back: crowdBack, mid: crowdMid, front: crowdFront },
  cabinet: { desktop: cabinetDesktop, mobile: cabinetMobile },
  marquee,
  buttons,
  joystick,
  screenInterior,
  wheel,
  pointer,
  tvHead,
  podium,
  gameWindow,
  lockedTape,
  playButton,
  panel,
  icons,
  covers: covers as Partial<Record<string, string>>,
}

export { manifest }

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

const warmed = new Set<string>()

export function preload(urls: (string | undefined)[]) {
  for (const url of urls) {
    if (!url || warmed.has(url)) continue
    warmed.add(url)
    new Image().src = url
  }
}

export const ARENA_ART = [art.wheel, art.pointer, art.podium, art.tvHead]
