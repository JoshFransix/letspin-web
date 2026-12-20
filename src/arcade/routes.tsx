import type { RouteObject } from 'react-router'
import { Claim } from './panels/Claim'
import { Faq } from './panels/Faq'
import { Leaderboard } from './panels/Leaderboard'
import { Nickname } from './panels/Nickname'
import { Player } from './panels/Player'
import { ChooseSize } from './screens/ChooseSize'
import { GameSelect } from './screens/GameSelect'
import { Review } from './screens/Review'
import { RoomScreen } from './screens/RoomScreen'

export const SCREEN_ROUTES: RouteObject[] = [
  { path: '/', element: <GameSelect /> },
  { path: '/play', element: <ChooseSize /> },
  { path: '/play/:size', element: <Review /> },
  { path: '/rooms/:id', element: <RoomScreen /> },
]

export const PANEL_ROUTES: RouteObject[] = [
  { path: '/nickname', element: <Nickname /> },
  { path: '/leaderboard', element: <Leaderboard /> },
  { path: '/players/:address', element: <Player /> },
  { path: '/faq', element: <Faq /> },
  { path: '/claim', element: <Claim /> },
]
