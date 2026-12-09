import { requestScrollFrame, subscribeToScrollFrame } from './scroll-frame';

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const interpolate = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

const trailPalette = ['#c994df', '#bea2f3', '#9eacfa', '#92c5e9', '#9bd9e5', '#a3c6f3', '#b0a6ee', '#c6a4e8', '#cf9ed6'];

type Point = { x: number; y: number };

function traceCurve(points: Point[], count: number, move: (x: number, y: number) => void,
  curve: (x1: number, y1: number, x2: number, y2: number, x: number, y: number) => void) {
  if (!count) return;
  move(points[0].x, points[0].y);
  for (let index = 0; index < count - 1; index++) {
    const from = points[index];
    const to = points[index + 1];
    const before = index > 0 ? points[index - 1] : from;
    const after = index + 2 < count ? points[index + 2] : to;
    curve(from.x + (to.x - before.x) / 6, from.y + (to.y - before.y) / 6,
      to.x - (after.x - from.x) / 6, to.y - (after.y - from.y) / 6, to.x, to.y);
  }
}

function createTrailRenderer(canvas: HTMLCanvasElement, colors: string[]) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const move = context.moveTo.bind(context);
  const curve = context.bezierCurveTo.bind(context);
  let width = 0;
  let height = 0;
  let dpr = 1;
  let gradient: CanvasGradient | undefined;

  return {
    resize(nextWidth: number, nextHeight: number, nextDpr: number) {
      if (width === nextWidth && height === nextHeight && dpr === nextDpr) return;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      canvas.width = Math.max(1, Math.ceil(width * dpr));
      canvas.height = Math.max(1, Math.ceil(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      gradient = context.createLinearGradient(0, 0, 0, height);
      colors.forEach((color, index) => gradient!.addColorStop(index / Math.max(1, colors.length - 1), color));
      context.lineCap = 'round';
      context.lineJoin = 'round';
    },
    clear() {
      context.clearRect(0, 0, width, height);
    },
    draw(points: Point[], count: number, opacity: number, showHalo: boolean) {
      context.clearRect(0, 0, width, height);
      if (!opacity || !count) return;
      context.strokeStyle = gradient ?? '#b0a6ee';
      context.beginPath();
      traceCurve(points, count, move, curve);
      if (showHalo) {
        context.globalAlpha = opacity * .26 * .74;
        context.lineWidth = 7;
        context.stroke();
      }
      context.globalAlpha = opacity * .74;
      context.lineWidth = 1.85;
      context.stroke();
    },
  };
}

function updateVariable(element: HTMLElement | SVGElement, name: string, value: string) {
  if (element.style.getPropertyValue(name) !== value) element.style.setProperty(name, value);
}

export function startProjectSpiral(world: HTMLElement) {
  const stage = world.querySelector<HTMLElement>('.archive-stage');
  const runway = world.querySelector<HTMLElement>('.archive-runway');
  const grid = world.querySelector<HTMLElement>('#project-archive');
  const stageLight = world.querySelector<HTMLElement>('.archive-stage-light');
  if (!stage || !runway || !grid || !stageLight) return;
  const light = stageLight;

  const slots = new Map(Array.from(grid.querySelectorAll<HTMLElement>('[data-folder-slot]'), (slot) => [slot.dataset.folderSlot, slot]));
  const desktopSlides = Array.from(stage.querySelectorAll<HTMLElement>('[data-spiral-project]')).flatMap((layer) => {
    const slot = slots.get(layer.dataset.spiralProject);
    const art = layer.querySelector<HTMLElement>('.folder-art');
    const charge = layer.querySelector<HTMLElement>('.folder-transfer');
    return slot && art ? [{ layer, art, slot, charge, x: 0, y: 0, width: 0, height: 0 }] : [];
  });
  if (!desktopSlides.length) return;
  const mobileSlides = desktopSlides.filter(({ layer }) => layer.hasAttribute('data-compact-preview'));
  const touchDepth = (index: number) => Math.round((1 + Math.cos(index * 1.08 + .2)) * 10) + 1;
  const trailCanvas = stage.querySelector<HTMLCanvasElement>('.spiral-trail');
  const trail = trailCanvas ? createTrailRenderer(trailCanvas, trailPalette) : undefined;
  const pulse = stage.querySelector<HTMLElement>('.spiral-trail-pulse');
  const captions = Array.from(grid.querySelectorAll<HTMLElement>('.folder-caption'));

  const preference = matchMedia('(prefers-reduced-motion: no-preference)');
  const mobile = matchMedia('(max-width: 760px), (hover: none) and (pointer: coarse)');
  // Some Android versions expose touch points in landscape while reporting no primary pointer.
  const touchLandscape = matchMedia('(max-width: 980px) and (hover: none)');
  const isCompact = () => mobile.matches || (navigator.maxTouchPoints > 0 && touchLandscape.matches);
  let start = 0;
  let distance = 0;
  let stageWidth = 0;
  let stageHeight = 0;
  let targetProgress = -1;
  let currentProgress = -1;
  let lastScrollTop = 0;
  let needsMeasurement = true;
  let trailCleared = true;
  let rafId = 0;
  let lastFrameTime = 0;
  let disposed = false;
  let resizePosition: { progress: number; hash: string } | undefined;

  // Pre-allocated scratch structures to avoid per-frame GC allocations during fast scrolling.
  const samplePool: Point[] = Array.from({ length: 64 }, () => ({ x: 0, y: 0 }));
  const slotScratch = { x: 0, y: 0, width: 0, height: 0 };
  const projScratch = { x: 0, y: 0, depth: 0, facing: 0, open: 0, pack: 0, scale: 1 };
  const pulsePoint = { x: 0, y: 0 };

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastFrameTime = 0;
  }

  function drawFrame(progress: number) {
    const compact = isCompact();
    const slides = compact && mobileSlides.length ? mobileSlides : desktopSlides;

    const phase = progress === 1 ? 'settled' : 'active';
    if (world.dataset.helix !== phase) world.dataset.helix = phase;
    if (progress === 1) return;

    const remaining = Math.max(0, start + distance - lastScrollTop);
    // Keep approaching previews in view across the longer runway, then match the real grid near landing.
    const beyondLanding = Math.max(0, remaining - stageHeight * .22);
    const landingOffset = remaining - beyondLanding + beyondLanding / (1 + beyondLanding / (stageHeight * .55));
    const captionAlignment = 1 - smooth((remaining - landingOffset - 3) / (stageHeight * .12));
    const captionOpacity = (smooth((progress - .78) / .14) * captionAlignment).toFixed(3);
    for (let i = 0; i < captions.length; i++) updateVariable(captions[i], '--folder-caption-opacity', captionOpacity);
    const lightOpacity = (1 - smooth((progress - .65) / .28)).toFixed(3);
    if (light.style.opacity !== lightOpacity) light.style.opacity = lightOpacity;

    const expand = smooth(progress / .54);
    const radius = compact
      ? interpolate(stageWidth * .10, stageWidth * .27, expand)
      : interpolate(79, Math.min(stageWidth * .235, 275), expand);
    const step = stageHeight * interpolate(.044, .091, expand);
    const midIndex = (slides.length - 1) / 2;

    function projectInto(index: number, slot: { x: number; y: number; width: number; height: number }) {
      const angle = index * 1.08 + .2 + expand * 1.55;
      const depth = (1 + Math.cos(angle)) / 2;
      const facing = Math.sin(angle);
      const open = smooth((progress - .36 - index * .011) / .41);
      const pack = smooth((progress - .66 - index * .009) / .17);
      const scale = interpolate(compact ? .73 : .54, compact ? 1.22 : 1.02, depth);
      const centerX = stageWidth / 2 + facing * radius - slot.width / 2;
      const centerY = stageHeight * .49 + (index - midIndex) * step - slot.height * .43;
      projScratch.x = interpolate(centerX, slot.x, open);
      projScratch.y = interpolate(centerY, slot.y + landingOffset, open);
      projScratch.depth = depth;
      projScratch.facing = facing;
      projScratch.open = open;
      projScratch.pack = pack;
      projScratch.scale = interpolate(scale, 1, open);
    }

    function sampleInto(index: number, out: Point) {
      const lower = Math.max(0, Math.min(slides.length - 1, Math.floor(index)));
      const from = slides[lower];
      const to = slides[Math.min(lower + 1, slides.length - 1)];
      const fraction = smooth(index - lower);
      slotScratch.x = interpolate(from.x, to.x, fraction);
      slotScratch.y = interpolate(from.y, to.y, fraction);
      slotScratch.width = interpolate(from.width, to.width, fraction);
      slotScratch.height = interpolate(from.height, to.height, fraction);
      projectInto(index, slotScratch);
      // The preview is 78% wide, sits at 12% of the folder height, and slides down as it is packed.
      const sheetCenter = slotScratch.height * .12 + slotScratch.width * .78 * (9 / 16) * (.5 - (1 - projScratch.pack) * .13);
      out.x = projScratch.x + slotScratch.width / 2;
      out.y = projScratch.y + slotScratch.height / 2 + (sheetCenter - slotScratch.height / 2) * projScratch.scale;
    }

    for (let index = 0; index < slides.length; index++) {
      const slide = slides[index];
      projectInto(index, slide);
      const facingTransform = compact ? '' : ` perspective(850px) rotateY(${(projScratch.facing * -50 * (1 - projScratch.open)).toFixed(3)}deg)`;
      slide.layer.style.transform = `translate3d(${projScratch.x.toFixed(2)}px, ${projScratch.y.toFixed(2)}px, 0)${facingTransform} scale(${projScratch.scale.toFixed(4)})`;
      slide.layer.style.opacity = interpolate(.54 + projScratch.depth * .46, 1, projScratch.open).toFixed(3);
      // Keep overlapping previews in a stable order on touch screens.
      const depthOrder = `${compact ? touchDepth(index) : Math.round(projScratch.depth * 20) + 1}`;
      if (slide.layer.style.zIndex !== depthOrder) slide.layer.style.zIndex = depthOrder;
      updateVariable(slide.art, '--folder-pack', projScratch.pack.toFixed(3));
      const charge = (smooth(projScratch.pack / .42) * (1 - smooth((projScratch.pack - .55) / .45))).toFixed(3);
      if (slide.charge && slide.charge.style.opacity !== String(+charge)) slide.charge.style.opacity = charge;
    }

    if (!trail) return;
    const trailOpacity = 1 - smooth((progress - .62) / .28);
    if (pulse) pulse.style.opacity = (trailOpacity * .84).toFixed(3);
    if (trailOpacity === 0) {
      if (!trailCleared) {
        trail.clear();
        trailCleared = true;
      }
      return;
    }
    const subdivisions = compact ? 2 : 3;
    const total = (slides.length - 1) * subdivisions;
    const lead = interpolate(2.25, .48, expand);
    const endSamples = compact ? 3 : 4;
    const last = slides.length - 1;
    let count = 0;
    for (let i = 0; i < endSamples; i++) sampleInto(-lead * (1 - i / endSamples), samplePool[count++]);
    for (let i = 0; i <= total; i++) sampleInto(i / subdivisions, samplePool[count++]);
    for (let i = 0; i < endSamples; i++) sampleInto(last + lead * (i + 1) / endSamples, samplePool[count++]);

    if (pulse) {
      sampleInto(interpolate(-lead, last + lead, clamp(progress / .87)), pulsePoint);
      pulse.style.transform = `translate3d(${pulsePoint.x.toFixed(2)}px, ${pulsePoint.y.toFixed(2)}px, 0)`;
    }
    trail.draw(samplePool, count, trailOpacity, !compact);
    trailCleared = false;
  }

  function tick(now: number) {
    rafId = 0;
    if (!world.dataset.helix || document.hidden) {
      lastFrameTime = 0;
      return;
    }
    const dt = lastFrameTime ? Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000)) : 1 / 60;
    lastFrameTime = now;
    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) <= 0.0002) {
      currentProgress = targetProgress;
      drawFrame(currentProgress);
      lastFrameTime = 0;
      return;
    }
    currentProgress += diff * (1 - Math.exp(-15 * dt));
    drawFrame(currentProgress);
    rafId = requestAnimationFrame(tick);
  }

  function render(scrollTop: number) {
    if (!world.dataset.helix || document.hidden) {
      stopLoop();
      return;
    }
    const compact = isCompact();
    const slides = compact && mobileSlides.length ? mobileSlides : desktopSlides;
    if (needsMeasurement) {
      // Read the settled grid once. During scrolling the sticky stage and the grid are separated only by the remaining runway.
      const stageBox = stage!.getBoundingClientRect();
      const gridBox = grid!.getBoundingClientRect();
      const top = Number.parseFloat(getComputedStyle(stage!).top);
      const holdPosition = resizePosition?.hash === location.hash ? resizePosition.progress : undefined;
      resizePosition = undefined;
      start = world.getBoundingClientRect().top + scrollTop - top;
      distance = runway!.getBoundingClientRect().height;
      stageWidth = stageBox.width;
      stageHeight = stageBox.height;
      trail?.resize(stageWidth, stageHeight, Math.min(window.devicePixelRatio || 1, 2));
      for (const slide of slides) {
        const box = slide.slot.getBoundingClientRect();
        slide.x = box.left - stageBox.left;
        slide.y = box.top - gridBox.top;
        slide.width = box.width;
        slide.height = box.height;
      }
      for (const { layer, width } of slides) layer.style.width = `${width}px`;
      if (holdPosition !== undefined) {
        scrollTo({ top: start + distance * holdPosition, behavior: 'instant' });
        scrollTop = scrollY;
      }
      needsMeasurement = false;
      if (!distance || !stageWidth || !stageHeight) return;
      lastScrollTop = scrollTop;
      const remaining = Math.max(0, start + distance - scrollTop);
      const snapped = remaining <= 1 ? 1 : clamp(1 - remaining / distance);
      targetProgress = snapped;
      if (currentProgress === -1 || snapped === 1 || holdPosition !== undefined) {
        stopLoop();
        currentProgress = snapped;
        drawFrame(currentProgress);
      } else if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
      return;
    }
    if (!distance || !stageWidth || !stageHeight) return;

    lastScrollTop = scrollTop;
    const remaining = Math.max(0, start + distance - scrollTop);
    const nextTarget = remaining <= 1 ? 1 : clamp(1 - remaining / distance);
    targetProgress = nextTarget;

    if (currentProgress === targetProgress && !rafId) return;

    // Settle immediately once scroll reaches the real grid so the sticky stage never pins above or clips scrolled-past rows.
    if (nextTarget === 1) {
      stopLoop();
      currentProgress = 1;
      drawFrame(1);
      return;
    }

    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function measure() {
    needsMeasurement = true;
    requestScrollFrame();
  }

  function syncProfile() {
    const priorEnd = start + distance;
    const priorProgress = currentProgress;
    world.toggleAttribute('data-compact-helix', isCompact());
    measure();
    if (world.dataset.helix && priorProgress === 1 && scrollY >= priorEnd && location.hash === '#project-archive') {
      grid!.scrollIntoView({ behavior: 'instant' });
    }
  }

  function onViewportResize() {
    if (Math.abs(innerWidth - stageWidth) <= 1) return;
    if (currentProgress > 0 && currentProgress < 1) resizePosition ??= { progress: currentProgress, hash: location.hash };
    measure();
  }

  function syncPreference() {
    if (!preference.matches) {
      stopLoop();
      delete world.dataset.helix;
      if (currentProgress > 0 && currentProgress < 1) grid!.scrollIntoView({ behavior: 'instant' });
      return;
    }
    // A direct link should stay on the real folders when the enhancement arrives.
    const previousGridTop = grid!.getBoundingClientRect().top;
    const atGrid = location.hash === '#project-archive' && previousGridTop < innerHeight;
    world.dataset.helix = 'settled';
    if (atGrid) grid!.scrollIntoView({ behavior: 'instant' });
    else if (previousGridTop < 0) {
      const shift = grid!.getBoundingClientRect().top - previousGridTop;
      if (shift > 0) scrollTo({ top: scrollY + shift, behavior: 'instant' });
    }
    needsMeasurement = true;
    render(scrollY);
  }

  const resize = new ResizeObserver(measure);
  resize.observe(stage);
  resize.observe(grid);
  resize.observe(document.body);
  void document.fonts?.ready.then(() => {
    if (!disposed) measure();
  });
  const unsubscribe = subscribeToScrollFrame(render);
  window.addEventListener('resize', onViewportResize);
  preference.addEventListener('change', syncPreference);
  mobile.addEventListener('change', syncProfile);
  touchLandscape.addEventListener('change', syncProfile);
  syncProfile();
  syncPreference();

  return () => {
    disposed = true;
    stopLoop();
    resize.disconnect();
    unsubscribe();
    window.removeEventListener('resize', onViewportResize);
    preference.removeEventListener('change', syncPreference);
    mobile.removeEventListener('change', syncProfile);
    touchLandscape.removeEventListener('change', syncProfile);
    trail?.clear();
    for (const caption of captions) caption.style.removeProperty('--folder-caption-opacity');
    delete world.dataset.helix;
    delete world.dataset.compactHelix;
  };
}
