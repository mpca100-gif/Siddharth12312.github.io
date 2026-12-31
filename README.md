# Siddharth Singh Sengar — Personal Portfolio

**[Live demo →](https://siddharth12312-github-io.vercel.app/)**

An editorial, interactive portfolio built with React, TypeScript, and Vite — featuring a warm linen/charcoal theme toggled by a hanging pull-cord, a skeuomorphic spiral flip-notepad, four interactive discipline doors, a 3D holographic ability card, a scroll-synced rotary dial timeline, and interactive project mockups.

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customizing Portrait

The hero section and Ability Card currently render a clean monochrome editorial vector illustration / monogram. To use your own portrait photo, place an image in `public/portrait.jpg` and replace the `<svg>` in `src/components/HeroSection.tsx` with `<img src="/portrait.jpg" alt="Siddharth Singh Sengar" />`.
