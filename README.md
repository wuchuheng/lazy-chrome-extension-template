# React + Vite + CRXJS

This template helps you quickly start developing Chrome extensions with React, TypeScript and Vite. It includes the CRXJS Vite plugin for seamless Chrome extension development.

## Features

- React with TypeScript
- TypeScript support
- Vite build tool
- CRXJS Vite plugin integration
- Chrome extension manifest configuration

## Quick start

Install the dependencies and build the extension for local use.

```sh
pnpm install --frozen-lockfile
npm run build
```

Enable **Developer mode** in `chrome://extensions` and load **dist** unpacked. The launch scripts build and load the same directory. For hot updates, run `npm run dev`, keep Vite running and reload the extension. Both workflows include the SQLite panel.

## Inspect the offscreen database

The default build includes `web-sqlite-js-devtools`. Open the extension details in `chrome://extensions`, inspect **src/offscreen/index.html**, then select **SQLite → db → logs**. The panel connects to the running database. SQL writes change the extension's live data. Reopen the inspector after reloading the extension.

The template uses `web-sqlite-js@2.6.0`. Migration `0.0.1` creates `logs` in `db/versions/0.0.1.sqlite3`. Older 2.3.x directories are separate. Back up old data before upgrading. Loading an unpacked extension from another directory can also change its extension ID and storage origin.

## Release

Run `npm run build:release` to create **dist-release** and a ZIP in **release**. Both exclude the debugging SDK. Distribute the release ZIP only.

## Project Structure

- `src/popup/` - Extension popup UI
- `src/content/` - Content scripts
- `manifest.config.ts` - Chrome extension manifest configuration

## Documentation

- [React Documentation](https://reactjs.org/)
- [Vite Documentation](https://vitejs.dev/)
- [CRXJS Documentation](https://crxjs.dev/vite-plugin)

## Chrome Extension Development Notes

- Use `manifest.config.ts` to configure your extension
- The CRXJS plugin automatically handles manifest generation
- Content scripts should be placed in `src/content/`
- Popup UI should be placed in `src/popup/`
