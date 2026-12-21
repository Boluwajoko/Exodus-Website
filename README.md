# Exodus Global Faith Network — Next.js rebuild

This project migrates the approved Exodus Global website direction into a modern component-based frontend.

## Stack
- Next.js 15 / React 19
- TypeScript
- Tailwind CSS 4 (PostCSS)
- Framer Motion for page and section motion
- Lucide React for a consistent icon system

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
```

## Deploy to Vercel
Import this repository into Vercel. Framework preset: Next.js. Build command: `npm run build`.
The project uses static export (`output: "export"`), so the build output is in `out/`.

## Assets
All images and the community MP4 are in `public/assets`. Keep this directory and filenames intact.
