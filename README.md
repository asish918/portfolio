# Portfolio

Static React site (Vite, TypeScript), prerendered to HTML at build time.

- `pnpm dev`: local development
- `pnpm build`: outputs `dist/`, which works at a domain root or in a subfolder
- `pnpm og`: redraw the share preview image (`public/og.png`) after changing the hero; build first
- `pnpm preview`: serve the build
- `pnpm test`, `pnpm lint`

All career content lives in `src/data/career.ts`. A new project also needs a drawing in `src/components/Landmarks.tsx`, and any new technology needs an icon in `src/components/ToolIcon.tsx`. `pnpm test` checks for both. The resume is `public/asish-mahapatra-resume.pdf`.

Pushing to `main` lints, tests, builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`). To build for another host, set `SITE_URL=https://your.site/` so shared links show their preview image.
