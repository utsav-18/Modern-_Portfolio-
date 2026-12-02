# Utsav Raj · Digital Intelligence

A personal portfolio for Utsav Raj, a full-stack developer and cloud engineer. The site showcases client work and projects spanning frontend, backend, cloud, and applied AI.

The existing public portfolio is listed in the project's GitHub repository. This refinement is available in the local checkout. [Existing Vercel deployment](https://modern-portfolio-theta-seven.vercel.app/) · [Repository](https://github.com/utsav-18/Modern-_Portfolio-)

## Screenshots

![Utsav Raj’s portfolio homepage](docs/refinement/desktop-home.webp)

[Mobile homepage](docs/refinement/mobile-home.webp) · [Client showcase](docs/refinement/desktop-work.webp) · [Career milestone](docs/refinement/desktop-journey.webp) · [Mobile navigation](docs/refinement/mobile-menu.webp)

## Homepage design

The hero pairs clear typography with an editorial crop from Utsav’s original outdoor portrait. The name, role, and links come first on mobile. The desktop layout gives the introduction and portrait complementary space, and the explore link leads into the existing project showcase.

The hero uses responsive AVIF images with WebP fallbacks and CSS for its entrance, hover states, and desktop scroll effects. The portrait source is `src/assets/profile.jpg`. The portrait, introduction, and links remain available with reduced motion and with JavaScript disabled. The social sharing image uses the same portrait and typography.

## Features

- Editorial homepage with a responsive portrait, concise professional introduction, and direct links to work, contact, GitHub and LinkedIn.
- A seven-site live client showcase and a project archive with accessible case studies, screenshots, and implementation details.
- Category-based technology explorer, developer dashboard, education and experience timeline, certifications, and achievements.
- A command palette available through Ctrl+K or Cmd+K, plus a terminal with command history, autocomplete, and portfolio information.
- A copyable email address, verified portfolio links, and an optional EmailJS contact form.
- Server-rendered static HTML, page metadata, social cards, Person structured data, sitemap, and robots directives.

## Local setup

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:5173. Use the following commands to validate and serve the production build.

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The default production preview is http://localhost:4173. The deployable output is `dist/`.

## Contact configuration

Copy `.env.example` to `.env.local` and fill in the browser-safe values from the EmailJS dashboard. The existing `PUBLIC_KEY`, `SERVICE_ID`, and `TEMPLATE_ID` aliases also work.

| Variable | Purpose |
| --- | --- |
| `VITE_EMAILJS_PUBLIC_KEY` | Browser public key |
| `VITE_EMAILJS_SERVICE_ID` | Email service identifier |
| `VITE_EMAILJS_TEMPLATE_ID` | Email template identifier |

The EmailJS template receives `name`, `email`, `subject`, and `message`. Add your deployed domain to the EmailJS origins list if you use origin restrictions. Use the direct email and copy actions when EmailJS is unconfigured. Keep all private credentials out of Vite variables. [EmailJS SDK reference](https://www.emailjs.com/docs/sdk/send/)

## Architecture

| Path | Responsibility |
| --- | --- |
| `src/App.tsx` | Single-page composition, anchor entry, keyboard shortcuts, and deferred motion |
| `src/components/layout` | Navigation, boot indicator, command palette, and footer |
| `src/components/sections` | Portfolio sections, case studies, dashboard, terminal, and contact |
| `src/components/ui` | Shared monogram, headings, icons, and native dialog |
| `src/lib/data.ts` and `src/lib/project-details.ts` | Portfolio information, links, and case-study content |
| `src/lib/animations.ts` | Desktop GSAP interactions and Lenis scroll behavior |
| `src/styles` | Digital Intelligence design tokens, layout, responsive behavior, and dialogs |
| `public` | Responsive WebP assets, self-hosted fonts and licenses, and discovery assets |
| `src/entry-server.tsx` and `scripts/prerender.mjs` | Build-time rendering of the homepage into static HTML |

React, TypeScript, and Vite power the app. GSAP and Lenis handle desktop motion, Framer Motion handles the terminal entrance, Lucide supplies interface icons, and EmailJS delivers messages when configured. Fonts are bundled locally as WOFF2. The refinement adds no npm dependencies.

## Vercel deployment

Import the repository into Vercel and select the Vite preset. Set the build command to `npm run build` and the output directory to `dist`. Add the EmailJS browser variables to the intended environments, then deploy from the branch you want to publish. The app uses native section anchors, so it needs no client-side route rewrites.

If the domain changes, update the canonical URL, Open Graph and Person URLs in `index.html`, plus the sitemap, robots file, and link above.


## Validation

Lint, strict TypeScript, the production build, and Chromium browser checks passed at all requested widths. The [refinement report](docs/refinement/report.md) includes verified client links, screenshots, the before-and-after Lighthouse results, and the remaining verification items.
