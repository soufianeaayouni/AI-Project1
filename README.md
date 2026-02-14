# Nano Banana | Future of Freshness

A premium Scrollytelling e-commerce site for cold-pressed juices. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run build
```

For local development:
```bash
npm run dev
```

## Image Setup

Place your product sequence images in:

- `public/images/mango/` - 1.webp through 120.webp
- `public/images/chocolate/` - 1.webp through 120.webp  
- `public/images/pomegranate/` - 1.webp through 120.webp

Each folder should contain 120 webp images named `1.webp`, `2.webp`, ... `120.webp` for the scroll-driven animation.

## Deployment

Configured for static export (`output: 'export'`). Compatible with Netlify Drop—upload the `out/` folder after build.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- HTML5 Canvas (image sequence)
