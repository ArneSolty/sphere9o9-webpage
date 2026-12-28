import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Survives Vite's in-process restarts (e.g. when this file changes).
const state = globalThis as { tailscaleServeStarted?: boolean }

/** Runs `tailscale serve` while the dev server is up and resets it on exit. */
function tailscaleServe(): Plugin {
  // The Windows installer does not always put tailscale on the PATH.
  const windowsPath = 'C:\\Program Files\\Tailscale\\tailscale.exe'
  const tailscale = existsSync(windowsPath) ? windowsPath : 'tailscale'

  return {
    name: 'tailscale-serve',
    apply: 'serve',
    configureServer({ httpServer, config }) {
      httpServer?.once('listening', () => {
        if (state.tailscaleServeStarted) return
        state.tailscaleServeStarted = true

        const address = httpServer.address()
        const port = address && typeof address === 'object' ? address.port : 5173

        spawn(tailscale, ['serve', '--bg', String(port)], {
          stdio: ['ignore', 'inherit', 'inherit'],
        }).on('error', (error) => {
          config.logger.warn(`tailscale serve failed: ${error.message}`)
        })

        process.once('exit', () => {
          spawnSync(tailscale, ['serve', 'reset'], { stdio: 'inherit' })
        })
        // Without a handler these signals would skip the 'exit' event.
        for (const signal of ['SIGINT', 'SIGHUP', 'SIGBREAK'] as const) {
          process.once(signal, () => process.exit())
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailscaleServe()],
  build: {
    rolldownOptions: {
      input: ['index.html', 'impressum/index.html', 'datenschutz/index.html'],
    },
  },
  server: {
    // Tailscale proxies to 127.0.0.1, so listen there on a fixed port.
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    allowedHosts: ['.ts.net'],
  },
})
