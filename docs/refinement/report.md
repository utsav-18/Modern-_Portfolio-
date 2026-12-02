# Portfolio refinement report

## Summary

The editorial homepage, color palette, typography, and single-page navigation remain the basis of the portfolio. This update adds all verified live client projects, the Eurofins milestone, a revised professional profile, and one native mobile navigation panel.

## Public document removal

Removed the public PDF asset and its links from the hero, contact section, dashboard, command palette, and terminal help and completion. The dashboard space now links to the career milestone. The current local production build contains no PDF files, and Vite served its HTML fallback at the former URL. The response contained no PDF.

**Existing deployment and Git history.** On December 2, 2026, the previously published Vercel deployment still returned HTTP 200 with `application/pdf` at the former asset path. The file also appears in existing Git commits `98bd5ba` and `63730a7`, including the history of `origin/main`. The public deployment and history were left intact as requested. The new private reference was used only for the content update.

## Verified freelance websites

On December 2, 2026, all seven sites below returned HTTP 200. Responses, visible project names or content, and the existing site screenshots were compared. The project cards use those real screenshots. Browser tests checked that every Live Website button opens a new tab and isolates its opener.

| Project | Verified website | Website detail |
| --- | --- | --- |
| Hari Engineering | [Live Website](https://industrialwebsite.vercel.app/) | Hydraulic equipment, services, and quote requests |
| Savitri Dental Hospital & Glow Savitri | [Live Website](https://www.drreemashukla.com/) | Dental and aesthetics site with appointment access |
| Parthrahi | [Live Website](https://www.parthrahi.com/) | Cab booking, route visualization, and dynamic fare calculation |
| Aayrah Tech Workshop | [Live Website](https://workshop.aayrahtech.com/) | Published workshop registration landing page |
| Optimize with Arpit | [Live Website](https://optimizewitharpit.com/) | Digital marketing services and case studies |
| Industrial Lubrication System | [Live Website](https://nikslubrication.in/) | NIKS Lubrication Pump Systems catalog and quote requests |
| ALAW | [Live Website](https://689d714ec7f21fab5bc44ccf--lawlfirm.netlify.app/) | Published legal website preview |

KVS Kabaddi Academy remains available through its case study and source code. Repo history and the public GitHub repository metadata supplied no verified deployment URL. Mini Airbnb’s live demo responded as WanderLust and remains in Full Stack Development. All 13 genuine projects remain accessible through the gallery and archive.

## Career and professional information

- The first Journey entry shows **Eurofins Scientific · Associate Software Developer · Offer Received · 2026**, with Bengaluru, Karnataka, India. The dashboard, command palette, and `experience` terminal command use the same career data. The status can be updated centrally when employment starts.
- The homepage introduction, About, terminal, page descriptions, and Person structured data reflect studies in IT and Cloud Computing, application development, REST APIs, and software fundamentals.
- Education now includes Alliance University, Mahabiri Saraswati Vidya Mandir, and Vatayan School, with the supplied dates, grades, and locations.
- The freelance and internship entries use the verified roles, remote location, dates, and summaries. Core Computer Science skills are grouped separately, SQL appears under databases, and the site retains the other documented technologies.
- Parthrahi, Hybrid Cloud Collision Detection, Urban Guardian AI, and FarmGrade AI use the current project descriptions. Existing project links and other documented work are preserved.
- Credentials now list the seven verified certificates. Certificate dates and the old separate IBM sustainability credential remain unconfirmed. The IBM sustainability internship remains in the Journey.
- Highlights show 180+ LeetCode problems, the HackArena and IBM workshop shortlists, and the SIH selection. The Microsoft AI for Good third prize is the featured achievement.
- Public email, GitHub, and LinkedIn identifiers matched the private reference. The portfolio continues to use those existing public contact details.

## Mobile navigation and motion

The baseline showed two mobile header controls for navigating to the same sections. The hamburger opened a dropdown that stayed open after outside clicks and left the document scrollable. A simultaneous duplicate panel remained unconfirmed in this checkout. There is now one hamburger and one native modal navigation panel. The mobile command palette action lives inside that panel, while desktop retains its command button. Tests covered outside dismissal, Escape, focus restoration and transfer, scroll locking, viewport changes, and all five section anchors.

The existing hero keeps its layout and reveals the supporting copy and actions in sequence. The project cards use screenshot masks and zoom, button arrow motion, and subtle pointer tilt on fine pointers. All projects are visible without filter controls. The Journey includes a connector reveal, milestone emphasis, and achievement styling. Skills use staggered entrances and restrained hover feedback. Existing Framer Motion terminal behavior and Lenis scrolling are preserved. GSAP project hover uses delegated events that clean up when the pointer leaves the preview, the page is hidden, or motion is disabled.

## Performance

Lighthouse 13.6.0 profiled the original refinement before the project filter buttons were removed. It compared the two production builds on the same localhost URL with the same Chrome configuration. The mobile values are medians of three runs. Desktop values are from one run per build.

| Metric | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | ---: | ---: | ---: | ---: |
| Performance | 90 | 91 | 100 | 100 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best practices | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| Largest Contentful Paint | 2.95 s | 2.42 s | 0.60 s | 0.62 s |
| Cumulative Layout Shift | 0.000 | 0.000 | 0.003 | 0.000 |
| Total Blocking Time | 262 ms | 301 ms | 15 ms | 31 ms |

The mobile median met the Performance and LCP targets. Median mobile Total Blocking Time rose from 262 ms to 301 ms. Lighthouse reports Total Blocking Time from a simulated page load.

The mobile 680-pixel portrait declined from 167 KB in WebP to 84 KB in AVIF. The existing WebP variants remain as browser fallbacks. Chromium loaded one portrait variant in the tested views. Mobile rendering of later client cards and sections is deferred until they approach the viewport. Their estimated heights reserve space while they are offscreen. The site uses the existing runtime packages.

## Validation

- ESLint, TypeScript, production build, and whitespace checks passed.
- Chromium checked all eight requested widths and an additional 1366-pixel laptop viewport. The hero fit at 1024 × 768, 1366 × 768, and 1366 × 640. The 1366 × 640 test also verified the Work anchor and client website link with JavaScript disabled. Other checks covered navigation, viewport overflow, all live website buttons and case studies, section anchors, skills, the command palette and terminal, keyboard and focus behavior, the contact form, and reduced motion.
- Automated axe checks reported zero violations in the tested homepage and dialogs. Browser regression checks reported zero unexpected errors.
- The repository has no separate package test script. Browser regression checks exercised the existing application and intercepted EmailJS requests.

## Screenshots

- [Desktop homepage](desktop-home.webp)
- [Mobile homepage](mobile-home.webp)
- [Selected Client Work](desktop-work.webp)
- [Career milestone](desktop-journey.webp)
- [Single mobile menu](mobile-menu.webp)

## Modified files

- `README.md`
- `docs/refinement/desktop-home.webp`
- `docs/refinement/desktop-journey.webp`
- `docs/refinement/desktop-work.webp`
- `docs/refinement/mobile-home.webp`
- `docs/refinement/mobile-menu.webp`
- `docs/refinement/report.md`
- `index.html`
- `public/Resume.pdf`
- `public/hero-portrait-400.avif`
- `public/hero-portrait-560.avif`
- `public/hero-portrait-680.avif`
- `public/hero-portrait-840.avif`
- `src/App.tsx`
- `src/components/layout/CommandPalette.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/sections/About.tsx`
- `src/components/sections/Contact.tsx`
- `src/components/sections/Dashboard.tsx`
- `src/components/sections/Experience.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/Projects.tsx`
- `src/components/sections/Skills.tsx`
- `src/components/sections/Terminal.tsx`
- `src/lib/animations.ts`
- `src/lib/data.ts`
- `src/lib/navigation.ts`
- `src/lib/project-details.ts`
- `src/styles/globals.css`
- `src/styles/hero.css`
- `src/styles/sections.css`
- `src/types/index.ts`

## Remaining verification

Field INP and frame rates on physical devices remain unmeasured. Live email delivery remains unverified. The deployment and Git history exposure above require separate authorization to address. The refinement is available in the local checkout.
