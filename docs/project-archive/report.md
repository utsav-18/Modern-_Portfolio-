# Project archive

The [motion and performance audit](motion.md) covers the illuminated trail, folder accents, touch-specific spiral, and latest browser measurements.

The portfolio's Work section contains 13 individually named project folders. Nine authentic project screenshots form a compact helix, separate as it rotates, and settle into the matching folders. The same scroll calculation runs in reverse as visitors scroll upward. Skip to project folders goes directly to the grid, and reduced-motion visitors start with the grid in place.

The screenshots and folders use project IDs from the existing portfolio data. Each pictured folder moves the same asset from its helix position into the closed cover. Opening or closing a pictured folder animates the screenshot between the folder and the native project dialog. The dialog keeps keyboard focus inside while open and restores the opener and scroll position on close. All case studies include the problem, implemented solution, features, and technology stack. The seven live client sites retain their Live Website links.

Urban Guardian AI, Hybrid Cloud Collision Detection, FarmGrade AI, and RehabTrack have documented case studies without screenshot assets in the repository and its image history. Their folders use the existing project text.

## Browser captures

- [Scroll recording with forward and reverse playback](spiral-preview.webp)
- [Desktop spiral](desktop-spiral.webp)
- [Screenshots entering the folders](desktop-folding.webp)
- [Settled desktop grid](desktop-folders.webp)
- [Mobile spiral](mobile-spiral.webp)
- [Open project on mobile](mobile-project.webp)

## Performance

Lighthouse 13.6 compared production builds served on the same local address. Mobile values are the medians of three runs per build. Desktop values are from one run per build. This measures the homepage at startup. The scroll interaction was reviewed in a separate browser test.

| Metric | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | ---: | ---: | ---: | ---: |
| Performance | 90 | 93 | 100 | 100 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| Largest Contentful Paint | 2.50 s | 2.35 s | 0.63 s | 0.53 s |
| Cumulative Layout Shift | 0.000 | 0.000 | 0.000 | 0.000 |
| Total Blocking Time | 314 ms | 268 ms | 19 ms | 29 ms |
| Project screenshot requests during the audit | 2 | 0 | 7 | 0 |

The portfolio defers thumbnail requests until the archive approaches the viewport. The spiral module is also loaded on approach for visitors who allow motion. Its passive scroll listener schedules at most one paint update per frame during the sequence and stops drawing outside the active range. The animation uses the existing responsive WebP assets and CSS transforms. Frame rates on physical devices and field INP were not measured.

## Validation

- ESLint, TypeScript, the production build, and the Git whitespace check passed.
- Chromium checked 320, 375, 390, 430, 768, 1024, 1366, 1440, and 1920 pixels. The laptop hero still filled its viewport.
- Desktop and touch tests measured the handoff positions, replayed the spiral backward, checked that project thumbnails were deferred, and verified folder open and close effects with scroll and focus restoration. All 13 folders opened on mobile and desktop.
- The skip link, direct folder anchor, repeated open and close, hover recovery, viewport changes, and reduced-motion behavior were exercised. Blocking the spiral module left the grid interactive.
- Axe reported zero violations in the pictured and text-only project dialogs checked.
