# Archive motion and performance audit

## What caused the instability

- **Folder hit testing.** The raised screenshot extended about 11 pixels beyond the button in the desktop audit, and moving descendants participated in pointer hit testing. A folder could also begin its hover pose behind the still-active spiral when the pointer was already over the grid. The button now owns a fixed hit area. Only the artwork and panels move, and pointer interaction starts after the scroll handoff.
- **Mobile scroll work.** A Chrome trace found repeated style recalculation during the scroll. The header set an inherited custom property on the document root on every update, read live section positions, and called React state on every frame. The archive also reassigned its phase attribute on every frame. The header now measures section offsets on layout changes, updates a local progress indicator, and changes React state when the active section changes. The archive writes its phase only at a boundary.
- **Animation ownership.** The desktop build used Lenis's automatic animation-frame loop alongside separate header and archive callbacks. GSAP only managed the Lenis lifecycle, and the audit found no active ScrollTrigger instances. The header and archive now share one passive native-scroll scheduler. CSS owns folder panels, hover, and window opacity. Web Animations owns the selected screenshot's movement, and Framer Motion stays confined to the terminal entrance. Removed the alternate dialog-opacity animation that overlapped the CSS fade.

## Rendering and interaction changes

- Desktop keeps nine moving previews. The touch profile uses six previews, two-dimensional position and scale, a thinner trail treatment, and a shorter scroll runway. All 13 folders and seven live client links remain. The line and screenshots use the same projected positions and scroll progress.
- The archive measures geometry when the layout changes. Width changes during the sequence restore its last visible progress. When browser chrome changes height, the stage uses stable small-viewport units. Drawing pauses outside the active range.
- The edge highlight uses translation inside a fixed mask. Moving previews use a simple transfer highlight. Responsive 320-pixel WebP variants are loaded on approach. The nine smaller variants total 84.7 kB, compared with 145.1 kB for the 480-pixel set. The project window still uses the higher-resolution screenshot.
- The screenshot transition takes its starting position from the click. It keeps the flying thumbnail visible until the larger image has decoded and can settle safely if the viewport changes or the detail pane is scrolled. Closing restores focus and the original scroll position, or the opener's position after a resize.
- Shared CSS duration and easing tokens coordinate the folder artwork, buttons, dialog, and screenshot transition. Reduced motion and a failed spiral import both leave a usable grid.

## Performance

### Scroll profiling

Chrome DevTools recorded the same 84 frame intervals during forward and reverse scrolling on each production build. The mobile viewport was 390 × 844 with 2× CPU throttling. The style recalculation column totals Chrome `UpdateLayoutTree` events in each trace. These are local lab measurements.

The performance comparisons cover the desktop and portrait profiles. The Chrome 109 gradient fallback and Android landscape detection were compatibility follow-ups verified separately.

| View | Median before / after | P95 before / after | Frames over 25 ms before / after | Style recalculation time before / after |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 36.0 / 16.7 ms | 250.7 / 200.1 ms | 78 / 26 | 2508 / 260 ms |
| Mobile | 107.2 / 16.7 ms | 233.5 / 100.0 ms | 83 / 19 | 8520 / 802 ms |

### High-throttle touch follow-up

A separate production-preview trace after localizing the spiral's per-frame styles used Chrome touch emulation at 390 × 844 CSS pixels and DPR 3. Four downward swipes reached the end of the animation. The trace used `devtools.timeline` and `blink.user_timing`; these event durations are not presented-frame intervals.

| CPU throttle | Ending progress | `UpdateLayoutTree` P95 | `Layout` P95 | `Paint` P95 |
| ---: | ---: | ---: | ---: | ---: |
| 4× | 0.982 | 8.33 ms | 1.22 ms | 2.61 ms |
| 6× | 0.968 | 20.48 ms | 36.29 ms | 4.15 ms |

The 4× run confirmed the 2110-pixel runway before tracing and had 15 project images loaded. In the 6× run, the initial setup query happened before lazy archive initialization (runway and image counts were zero); scrolling then activated the archive, so the setup was not identical. Trace categories and setup differed from the earlier table above; these measurements are not a strict before/after comparison. Neither emulated CPU throttling nor trace event durations establish physical-device frame pacing.

### Initial page load

Lighthouse 13.6 used equivalent settings on localhost production previews. Mobile values are medians of three runs. Desktop values are from one run per build.

| Metric | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | ---: | ---: | ---: | ---: |
| Performance | 90 | 91 | 100 | 100 |
| Accessibility | 100 | 100 | 100 | 100 |
| Largest Contentful Paint | 2.34 s | 2.32 s | 0.55 s | 0.55 s |
| Cumulative Layout Shift | 0.000 | 0.000 | 0.000 | 0.000 |
| Total Blocking Time | 352 ms | 326 ms | 4 ms | 36 ms |
| Initial project thumbnail requests | 0 | 0 | 0 | 0 |

## Browser and device checks

- Desktop Chrome and Chrome touch emulation covered forward, reverse, and rapid direction changes, stable folder hit testing, repeated opens and closes, skipped motion, and viewport rotation. The responsive regression also checked the archive from 320 through 1920 pixels and all 13 project dialogs.
- Playwright WebKit used iPhone 13 emulation on Windows for a cross-engine compatibility check. It represents WebKit rendering and interaction under emulation.
- Chrome 109 on a read-only Pixel 5 Android emulator passed the six-preview landscape profile, forward and reverse programmatic scrolling, two folder opens and closes, and the legacy gradient fallback. Native swipe automation timed out in the emulator.
- Axe reported zero violations in the pictured and text-only dialogs checked. Sixteen consecutive keyboard opens and closes left zero project dialogs and kept the same number of resize listeners. ESLint, TypeScript, the production build, and the repository whitespace check passed.

## Remaining limitations

Long frames still appeared in the stress traces. Physical-device frame pacing, Safari on physical iOS hardware, and real-user INP remain unmeasured.

## Captures

- [Reversible desktop spiral](spiral-preview.webp)
- [Desktop spiral](desktop-spiral.webp), [folder handoff](desktop-folding.webp), and [settled folders](desktop-folders.webp)
- [Mobile spiral](mobile-spiral.webp) and [mobile project preview](mobile-project.webp)

## Modified files

- `README.md`
- `docs/project-archive/desktop-folders.webp`
- `docs/project-archive/desktop-folding.webp`
- `docs/project-archive/desktop-spiral.webp`
- `docs/project-archive/mobile-project.webp`
- `docs/project-archive/mobile-spiral.webp`
- `docs/project-archive/motion.md`
- `docs/project-archive/report.md`
- `docs/project-archive/spiral-preview.webp`
- `public/projects-img/aayrah-320.webp`
- `public/projects-img/airbnb-320.webp`
- `public/projects-img/arpit-320.webp`
- `public/projects-img/hari-320.webp`
- `public/projects-img/health-care-320.webp`
- `public/projects-img/kvs-320.webp`
- `public/projects-img/lawfirm-320.webp`
- `public/projects-img/lub-320.webp`
- `public/projects-img/parthrahi-320.webp`
- `src/App.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/sections/ProjectFolder.tsx`
- `src/components/sections/ProjectWindow.tsx`
- `src/components/sections/Projects.tsx`
- `src/components/ui/Modal.tsx`
- `src/lib/animations.ts`
- `src/lib/project-spiral.ts`
- `src/lib/scroll-frame.ts`
- `src/styles/globals.css`
- `src/styles/project-archive.css`
