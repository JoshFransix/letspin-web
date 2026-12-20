import { matchPath } from 'react-router'

const PANEL_PATHS = ['/nickname', '/leaderboard', '/players/:address', '/faq', '/claim']

export function isPanelPath(pathname: string) {
  return PANEL_PATHS.some((pattern) => matchPath(pattern, pathname) !== null)
}
