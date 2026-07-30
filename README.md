# naitik.online

Personal site for Naitik Joshi. Full-stack engineer, AI systems and fintech platforms.

A single scroll-driven page whose palette is interpolated from scroll position across four
acts, dark to light to dark. The set piece is an exploded isometric view of the VendorLogic
platform architecture.

Read [design.md](./design.md) for the research basis, the motion spec, the copy rules, and
the accessibility contract. Change that first, then change the code.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict
- Tailwind CSS v4 for layout, hand-written CSS for the theme token system
- GSAP 3 with ScrollTrigger for scrubbed and sticky motion
- Lenis for smooth scroll, driven off the GSAP ticker
- Inter Tight and JetBrains Mono, self hosted at build via `next/font/google`

No images, no video, no WebGL, no runtime data fetching. The page is fully static.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Content

All copy lives in `lib/content.ts`. Section order and act assignment live in
`lib/sections.ts`, palettes included. Editing content requires no component changes.

## Deployment

Deployed on Vercel from the `main` branch. Zero configuration, zero environment variables.
Custom domain: naitik.online.

## Notes for future edits

- Every color must come from a CSS custom property. Hardcoding a hex breaks the act scrub.
- No em dashes anywhere, including code comments.
- Every scroll-linked effect needs a `prefers-reduced-motion: reduce` path and a path for
  viewports under 900px.
