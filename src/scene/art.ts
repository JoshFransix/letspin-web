import buttons from '../assets/scene/buttons.webp'
import cabinetDesktop from '../assets/scene/cabinet-desktop.webp'
import cabinetMobile from '../assets/scene/cabinet-mobile.webp'
import cityMid from '../assets/scene/city-mid.webp'
import cityNear from '../assets/scene/city-near.webp'
import crowdBack from '../assets/scene/crowd-back.webp'
import crowdFront from '../assets/scene/crowd-front.webp'
import crowdMid from '../assets/scene/crowd-mid.webp'
import fan from '../assets/scene/fan.webp'
import haze1 from '../assets/scene/haze-1.webp'
import haze2 from '../assets/scene/haze-2.webp'
import haze3 from '../assets/scene/haze-3.webp'
import haze4 from '../assets/scene/haze-4.webp'
import joystick from '../assets/scene/joystick.webp'
import manifest from '../assets/scene/manifest.json'
import marquee from '../assets/scene/marquee.webp'
import screenInterior from '../assets/scene/screen-interior.webp'
import sky from '../assets/scene/sky.webp'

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
}

export { manifest }

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}
