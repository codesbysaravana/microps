import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

const here = (p: string) => path.resolve(__dirname, p)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': here('src/aether'),
      'next/link': here('src/aether/shims/link.tsx'),
      'next/image': here('src/aether/shims/image.tsx'),
      'next/navigation': here('src/aether/shims/navigation.ts'),
    },
  },
})
