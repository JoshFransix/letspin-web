import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/geist'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/silkscreen/400.css'
import '@fontsource/silkscreen/700.css'
import './index.css'
import './lib/web3'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { WagmiProvider } from 'wagmi'
import { Layout } from './components/Layout'
import { ArcadeShell } from './arcade/ArcadeShell'
import { ChooseSize } from './arcade/screens/ChooseSize'
import { GameSelect } from './arcade/screens/GameSelect'
import { Nickname } from './arcade/screens/Nickname'
import { Review } from './arcade/screens/Review'
import { RoomScreen } from './arcade/screens/RoomScreen'
import { syncRoomsInto } from './lib/live'
import { wagmiConfig } from './lib/web3'
import { FairnessPage } from './pages/FairnessPage'
import { LeaderboardPage } from './pages/LeaderboardPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlayerPage } from './pages/PlayerPage'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 10_000, refetchOnWindowFocus: false } },
})
syncRoomsInto(queryClient)

const router = createBrowserRouter([
  {
    element: <ArcadeShell />,
    children: [
      { path: '/', element: <GameSelect /> },
      { path: '/play', element: <ChooseSize /> },
      { path: '/play/:size', element: <Review /> },
      { path: '/rooms/:id', element: <RoomScreen /> },
      { path: '/nickname', element: <Nickname /> },
    ],
  },
  {
    element: <Layout />,
    children: [
      { path: '/leaderboard', element: <LeaderboardPage /> },
      { path: '/players/:address', element: <PlayerPage /> },
      { path: '/fairness', element: <FairnessPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </WagmiProvider>
  </StrictMode>,
)
