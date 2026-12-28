import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import { crx } from '@crxjs/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import zip from 'vite-plugin-zip-pack'
import { webSqliteDevTools } from 'web-sqlite-js-devtools/vite'
import manifest from './manifest.config.js'
import { sqliteDevServer } from './scripts/sqlite-dev-server.js'
import { name, version } from './package.json'

const offscreen = 'src/offscreen/index.html'

export default defineConfig(({ command, mode }) => {
  const release = command === 'build' && mode === 'production'
  const outDir = release ? 'dist-release' : 'dist'

  return {
    resolve: {
      alias: {
        '@': `${path.resolve(__dirname, 'src')}`,
      },
    },
    plugins: [
      react(),
      crx({ manifest }),
      tailwindcss(),
      command === 'serve' ? sqliteDevServer(offscreen) : webSqliteDevTools({ offscreen }),
      release &&
        zip({ inDir: outDir, outDir: 'release', outFileName: `crx-${name}-${version}.zip` }),
    ],
    server: {
      cors: {
        origin: [/chrome-extension:\/\//],
      },
    },
    build: {
      outDir,
      sourcemap: true,
      rollupOptions: {
        input: {
          offscreen,
        },
      },
    },
  }
})
