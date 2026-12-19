import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/geist'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import './lib/web3'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { WagmiProvider } from 'wagmi'
import { Layout } from './components/Layout'
import { ArcadePreview } from './scene/ArcadePreview'
import { syncRoomsInto } from './lib/live'
import { wagmiConfig } from './lib/web3'
import { FairnessPage } from './pages/FairnessPage'
import { LeaderboardPage } from './pages/LeaderboardPage'
import { LobbyPage } from './pages/LobbyPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlayerPage } from './pages/PlayerPage'
import { RoomPage } from './pages/RoomPage'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 10_000, refetchOnWindowFocus: false } },
})
syncRoomsInto(queryClient)

const router = createBrowserRouter([
  { path: '/arcade', element: <ArcadePreview /> },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <LobbyPage /> },
      { path: '/rooms/:id', element: <RoomPage /> },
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
