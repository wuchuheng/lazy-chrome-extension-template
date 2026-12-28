import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { send, type Plugin } from 'vite'

const folder = 'web-sqlite-devtools'
export const devtoolsPage = folder + '/devtools.html'

// SDK 2.0.1 installs the panel at build time. CRXJS serves extension pages through Vite during HMR.
export function sqliteDevServer(offscreen: string): Plugin {
  return {
    name: 'sqlite-dev-server',
    apply: 'serve',
    transformIndexHtml(html, { path: url }) {
      if (url !== '/' + offscreen) return
      return html.replace(
        '</body>',
        `<script type="module" src="/${folder}/offscreen.js"></script></body>`
      )
    },
    configureServer(server) {
      const entry = import.meta.resolve('web-sqlite-js-devtools/vite')
      const root = fileURLToPath(new URL('./dist/', entry))
      const assets = new Map<string, Buffer | string>()
      for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
        if (!file.isFile()) continue
        const src = path.join(file.parentPath, file.name)
        assets.set('/' + path.relative(root, src).split(path.sep).join('/'), readFileSync(src))
      }
      assets.set(
        '/devtools.html',
        `<!doctype html><script src="./devtools.js" data-offscreen="${offscreen}"></script>`
      )
      server.middlewares.use('/' + folder, (req, res, next) => {
        const key = req.url?.split('?')[0] ?? ''
        const body = assets.get(key)
        if (!body) return next()
        const ext = path.extname(key).slice(1)
        const type = ext === 'wasm' ? 'application/wasm' : ext === 'svg' ? 'image/svg+xml' : ext
        send(req, res, body, type, { map: { mappings: '' } })
      })
    },
  }
}
