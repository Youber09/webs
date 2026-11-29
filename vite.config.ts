import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['images/*.png', 'images/*.jpg', 'favicon.png'], // match your file in public/
    manifest: {
      name: 'Webetu',
      short_name: 'Webetu',
      display: 'standalone',
      "theme_color": "#ffffff",
      "background_color": "#ffffff",
      icons: [
        {
          src: 'favicon.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any maskable'
        }
      ]
    }
  })],
})
