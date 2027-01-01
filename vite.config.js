import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Dev server only: serves the private repo's plaintext, and reloads when it changes.
// Never part of a build (apply: 'serve').
const devContent = () => {
  const file = path.resolve(__dirname, '../love-festival-source/source/content.json')
  return {
    name: 'dev-content',
    apply: 'serve',
    configureServer(server) {
      server.watcher.add(file)
      server.watcher.on('change', (f) => f === file && server.ws.send({ type: 'full-reload' }))
      server.middlewares.use('/love-festival/dev-content.json', (_, res) => {
        if (!fs.existsSync(file)) return res.writeHead(404).end()
        res.setHeader('Content-Type', 'application/json')
        res.end(fs.readFileSync(file))
      })
    },
  }
}

// base must match the GitHub Pages project path, or assets 404
export default defineConfig({
  base: '/love-festival/',
  plugins: [react(), devContent()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
})
