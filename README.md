# Kinet homepage

Standalone Astro static site for https://trykinet.com/. Built with Node 24 and npm.

## Local preview

Run `npm ci`, `npm run check`, `npm run build` and `npm run preview`. Open http://localhost:4321/. Use `npm run dev` for live editing.

With the preview running on port 4321 and Google Chrome installed, run `npm test` in another terminal. Playwright saves full-page captures in tests/. No separate lint configuration is present.

## Root deployment

Create a separate static hosting project for this repository. Set the project root to the repository root, use Node 24, install with `npm ci`, build with `npm run build` and serve the contents of `dist/` at `/`. Keep the default root base path and serve the generated _astro directory unchanged. Check the host's preview before attaching trykinet.com to this project and enabling HTTPS. Leave docs.trykinet.com, its DNS record and the Kinet Pages workflow intact.

## Maintenance

Check the [latest stable release](https://github.com/pphilfre/Kinet/releases/latest) and both Windows assets before editing src/release.ts. Verify the unsigned flag with each update. The download anchors point directly at GitHub.

The original icon and screenshots come from [Kinet](https://github.com/pphilfre/Kinet) under src-tauri/icons and site/docs. The smaller images are proportional 720px copies. The Fourier study uses Astro server-rendered SVG and a TypeScript browser script. The interactive surfaces and sunflower are browser illustrations. The 25-second render comes from public/example.mp4 in Kinet. The poster is its six-second frame.