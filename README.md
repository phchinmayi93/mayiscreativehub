# Chinmayi P H — Immersive 3D Portfolio

A navigable cobalt-blue virtual creative studio built with Next.js, React Three Fiber and Three.js. Visitors can orbit the room, select interactive stations, explore career/project panels and ask a local portfolio Q&A assistant.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize

- `src/data/portfolio.ts`: career history, skills and project entries.
- `src/components/StudioScene.tsx`: 3D room, interactive stations and avatar placeholder.
- `src/components/Portfolio.tsx`: studio panels, chat knowledge base and UI.
- `public/resume/CHINMAYI-PH-Resume.pdf`: replace with the latest resume.
- Add creative images under `public/images/creative/` and connect them to the gallery.
- Add a rigged `.glb` female avatar in `public/models/` and replace the modular placeholder group in `StudioScene.tsx` with `<useGLTF />` from Drei.

## Current interaction model

The chat uses a local, fixed Q&A knowledge base. It does not call an AI service. The female character is currently a stylized 3D primitive placeholder; it is ready to be replaced with a custom rigged GLB/GLTF avatar with facial blend shapes for lip-sync.

Project URLs are intentionally blank until supplied. The contact links open email, phone, LinkedIn and WhatsApp directly.
