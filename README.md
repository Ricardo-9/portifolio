# Ricardo Rocha Alves — Portfolio

A reference-led, English-language portfolio built with Next.js App Router, React, TypeScript, custom CSS, and Motion. Server-rendered pages present real business websites, a backend engineering case study, and a clearly labeled frontend exploration.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Verify

```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

Browser tests use installed Google Chrome on macOS when available; otherwise run `npx playwright install chromium` first. The suite covers filtering, keyboard-operated disclosures, case-study transitions, direct route access, image loading, mobile navigation, 320–1920px layouts, reduced motion, and automated WCAG A/AA checks. Decorative ghost words are excluded from contrast checks because they repeat the accessible section headings.

## Content and assets

- `lib/profile.ts`: biography, experience, education, stack, services, and social profiles.
- `lib/projects.ts`: project classifications, technologies, live/repository links, and factual case studies.
- `components/`: reusable layout and isolated interactive components.
- `app/globals.css`: visual system and responsive compositions.
- `public/images/`: supplied real portrait and atmosphere extracted from the supplied reference video.
- `public/images/projects/`: authentic captures from the Rômulo, ERCON, and Danielle live sites. `accountability.svg` is a labeled architecture illustration; `accountability-erd.png` is the project's real repository diagram.
- `public/fonts/`: locally hosted Manrope files and their open-font license.

The original reference materials are retained at the repository root. They are not shipped as public assets.

Contact buttons open the user's email client. There is no simulated form submission or backend email service. English is the primary and currently implemented language.

## Production

```bash
npm run build
npm start
```

The app can be deployed as a standard Next.js project. Set `NEXT_PUBLIC_SITE_URL` to the final public URL for social-preview metadata, or use the automatically detected Vercel production URL. No database, API keys, or external runtime services are required.
