import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          web3: ['wagmi', 'viem', '@tanstack/react-query'],
          appkit: ['@reown/appkit', '@reown/appkit-adapter-wagmi'],
        },
      },
    },
  },
})
