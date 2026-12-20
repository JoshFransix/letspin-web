import '@fontsource/silkscreen/400.css'
import '@fontsource/silkscreen/700.css'
import './index.css'
import './lib/web3'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { WagmiProvider } from 'wagmi'
import { ArcadeShell } from './arcade/ArcadeShell'
import { PANEL_ROUTES, SCREEN_ROUTES } from './arcade/routes'
import { syncRoomsInto } from './lib/live'
import { wagmiConfig } from './lib/web3'

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 10_000, refetchOnWindowFocus: false } },
})
syncRoomsInto(queryClient)

const router = createBrowserRouter([
  {
    element: <ArcadeShell />,
    children: [
      ...SCREEN_ROUTES,
      ...PANEL_ROUTES,
      { path: '/fairness', element: <Navigate to="/faq" replace /> },
      { path: '*', element: <Navigate to="/" replace /> },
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
