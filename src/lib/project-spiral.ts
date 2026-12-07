import { requestScrollFrame, subscribeToScrollFrame } from './scroll-frame';

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const interpolate = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

type Point = { x: number; y: number };
type TouchPreview = { image: HTMLImageElement; x: number; y: number; width: number; height: number; scale: number; opacity: number };

function traceCurve(points: Point[], move: (x: number, y: number) => void,
  curve: (x1: number, y1: number, x2: number, y2: number, x: number, y: number) => void) {
  move(points[0].x, points[0].y);
  for (let index = 0; index < points.length - 1; index++) {
    const from = points[index];
    const to = points[index + 1];
    const before = points[index - 1] ?? from;
    const after = points[index + 2] ?? to;
    curve(from.x + (to.x - before.x) / 6, from.y + (to.y - before.y) / 6,
      to.x - (after.x - from.x) / 6, to.y - (after.y - from.y) / 6, to.x, to.y);
  }
}

function curveThrough(points: Point[]) {
  const pair = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  let path = '';
  traceCurve(points, (x, y) => { path = `M${pair(x, y)}`; }, (x1, y1, x2, y2, x, y) => {
    path += `C${pair(x1, y1)} ${pair(x2, y2)} ${pair(x, y)}`;
  });
  return path;
}

function createTouchTrail(stage: HTMLElement, colors: string[]) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return;
  canvas.className = 'spiral-touch-trail';
  stage.prepend(canvas);
  const move = context.moveTo.bind(context);
  const curve = context.bezierCurveTo.bind(context);
  let width = 0;
  let height = 0;
  return {
    resize(nextWidth: number, nextHeight: number) {
      if (width === nextWidth && height === nextHeight) return;
      width = nextWidth;
      height = nextHeight;
      // The trail needs one pixel per CSS pixel, including on high-DPI phones.
      canvas.width = Math.ceil(width);
      canvas.height = Math.ceil(height);
      const gradient = context.createLinearGradient(0, 0, 0, height);
      colors.forEach((color, index) => gradient.addColorStop(index / Math.max(1, colors.length - 1), color));
      context.strokeStyle = colors.length ? gradient : '#b0a6ee';
      context.lineWidth = 1.65;
      context.lineCap = 'round';
    },
    draw(points: Point[], opacity: number) {
      context.clearRect(0, 0, width, height);
      if (!opacity) return;
      context.globalAlpha = opacity * .74;
      context.beginPath();
      traceCurve(points, move, curve);
      context.stroke();
    },
    preview({ image, x, y, width, height, scale, opacity }: TouchPreview) {
      context.save();
      context.globalAlpha = opacity;
      context.beginPath();
      if (typeof context.roundRect === 'function') context.roundRect(x, y, width, height, 5.75 * scale);
      else context.rect(x, y, width, height);
      context.clip();
      context.fillStyle = '#a894b7';
      context.fillRect(x, y, width, height);
      context.drawImage(image, x + scale, y + scale, width - 2 * scale, height - 2 * scale);
      context.restore();
    },
    remove() { canvas.remove(); },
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
    const image = layer.querySelector<HTMLImageElement>('.folder-sheet img');
    return slot && art ? [{ layer, art, slot, charge, image, x: 0, y: 0, width: 0, height: 0 }] : [];
  });
  if (!desktopSlides.length) return;
  const mobileSlides = desktopSlides.filter(({ layer }) => layer.hasAttribute('data-compact-preview'));
  const touchDepth = (index: number) => Math.round((1 + Math.cos(index * 1.08 + .2)) * 10) + 1;
  const touchOrder = mobileSlides.map((slide, index) => ({ slide, index })).sort((a, b) => touchDepth(a.index) - touchDepth(b.index));
  const trail = stage.querySelector<SVGSVGElement>('.spiral-trail');
  const trailPath = trail?.querySelector('path');
  const pulse = stage.querySelector<HTMLElement>('.spiral-trail-pulse');
  const trailGradient = trail?.querySelector('linearGradient');
  const trailStops = Array.from(trailGradient?.querySelectorAll('[data-trail-depth]') ?? []);
  const tips = trailGradient?.querySelectorAll('[data-trail-tip]');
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
  let progress = -1;
  let needsMeasurement = true;
  let gradientFrame = -1;
  let touchTrail: ReturnType<typeof createTouchTrail>;
  let touchTrailRequested = false;
  let touchTrailCleared = true;
  let touchImagesReady = false;
  let touchPreviewMode = false;
  const imageLoads = new AbortController();
  let resizePosition: { progress: number; hash: string } | undefined;

  function prepareTouchImages() {
    const images = mobileSlides.flatMap(({ image }) => image ? [image] : []);
    if (images.length !== mobileSlides.length) return;
    let decoding = false;
    const decodeWhenLoaded = () => {
      if (decoding || !images.every((image) => image.complete && image.naturalWidth)) return;
      decoding = true;
      void Promise.all(images.map((image) => image.decode().catch(() => undefined))).then(() => {
        if (imageLoads.signal.aborted) return;
        touchImagesReady = images.every((image) => image.naturalWidth);
        requestScrollFrame();
      });
    };
    for (const image of images) {
      if (!image.complete) image.addEventListener('load', decodeWhenLoaded, { once: true, signal: imageLoads.signal });
      image.loading = 'eager';
    }
    decodeWhenLoaded();
  }

  function render(scrollTop: number) {
    if (!world.dataset.helix || document.hidden) return;
    if (!needsMeasurement && (progress === 0 && scrollTop <= start || progress === 1 && scrollTop >= start + distance)) return;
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
      if (compact && !touchTrailRequested) {
        touchTrailRequested = true;
        touchTrail = createTouchTrail(stage!, trailStops.map((stop) => stop.getAttribute('stop-color') ?? '#b0a6ee'));
        if (touchTrail) prepareTouchImages();
      }
      stage!.toggleAttribute('data-touch-trail', compact && Boolean(touchTrail));
      if (compact) touchTrail?.resize(stageWidth, stageHeight);
      trail?.setAttribute('viewBox', `0 0 ${stageWidth} ${stageHeight}`);
      trailGradient?.setAttribute('y2', String(stageHeight));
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
      progress = -1;
      gradientFrame = -1;
    }
    if (!distance || !stageWidth || !stageHeight) return;

    const remaining = Math.max(0, start + distance - scrollTop);
    // Native anchor scrolling can land within a fractional pixel of the grid.
    const next = remaining <= 1 ? 1 : clamp(1 - remaining / distance);
    const rasterTrail = compact ? touchTrail : undefined;
    const previewOnCanvas = Boolean(rasterTrail && touchImagesReady && next < .72);
    if (progress === next && touchPreviewMode === previewOnCanvas) return;
    if (touchPreviewMode !== previewOnCanvas) {
      touchPreviewMode = previewOnCanvas;
      stage!.toggleAttribute('data-touch-previews', touchPreviewMode);
    }
    progress = next;
    const phase = progress === 1 ? 'settled' : 'active';
    if (world.dataset.helix !== phase) world.dataset.helix = phase;
    if (progress === 1) return;

    // Keep approaching previews in view across the longer runway, then match the real grid near landing.
    const beyondLanding = Math.max(0, remaining - stageHeight * .22);
    const landingOffset = remaining - beyondLanding + beyondLanding / (1 + beyondLanding / (stageHeight * .55));
    const captionAlignment = 1 - smooth((remaining - landingOffset - 3) / (stageHeight * .12));
    const captionOpacity = (smooth((progress - .83) / .15) * captionAlignment).toFixed(3);
    for (const caption of captions) updateVariable(caption, '--folder-caption-opacity', captionOpacity);
    const lightOpacity = (1 - smooth((progress - .7) / .29)).toFixed(3);
    if (light.style.opacity !== lightOpacity) light.style.opacity = lightOpacity;

    const expand = smooth(progress / .56);
    const radius = compact
      ? interpolate(stageWidth * .10, stageWidth * .27, expand)
      : interpolate(79, Math.min(stageWidth * .235, 275), expand);
    const step = stageHeight * interpolate(.044, .091, expand);

    function project(index: number, slot: { x: number; y: number; width: number; height: number }) {
      const angle = index * 1.08 + .2 + expand * 1.55;
      const depth = (1 + Math.cos(angle)) / 2;
      const facing = Math.sin(angle);
      const open = smooth((progress - .39 - index * .012) / .49);
      const pack = smooth((progress - .72 - index * .009) / .20);
      const scale = interpolate(compact ? .73 : .54, compact ? 1.22 : 1.02, depth);
      const centerX = stageWidth / 2 + facing * radius - slot.width / 2;
      const centerY = stageHeight * .49 + (index - (slides.length - 1) / 2) * step - slot.height * .43;
      const x = interpolate(centerX, slot.x, open);
      const y = interpolate(centerY, slot.y + landingOffset, open);
      return { x, y, depth, facing, open, pack, scale: interpolate(scale, 1, open) };
    }

    function sample(index: number) {
      const lower = Math.max(0, Math.min(slides.length - 1, Math.floor(index)));
      const from = slides[lower];
      const to = slides[Math.min(lower + 1, slides.length - 1)];
      const fraction = smooth(index - lower);
      const slot = {
        x: interpolate(from.x, to.x, fraction), y: interpolate(from.y, to.y, fraction),
        width: interpolate(from.width, to.width, fraction), height: interpolate(from.height, to.height, fraction),
      };
      const position = project(index, slot);
      // The preview is 78% wide, sits at 12% of the folder height, and slides down as it is packed.
      const sheetCenter = slot.height * .12 + slot.width * .78 * (9 / 16) * (.5 - (1 - position.pack) * .13);
      return {
        x: position.x + slot.width / 2,
        y: position.y + slot.height / 2 + (sheetCenter - slot.height / 2) * position.scale,
        depth: position.depth,
      };
    }

    if (!touchPreviewMode) for (const [index, slide] of slides.entries()) {
      const { x, y, depth, facing, open, pack, scale } = project(index, slide);
      const facingTransform = compact ? '' : ` perspective(850px) rotateY(${(facing * -50 * (1 - open)).toFixed(2)}deg)`;
      slide.layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)${facingTransform} scale(${scale.toFixed(3)})`;
      slide.layer.style.opacity = interpolate(.54 + depth * .46, 1, open).toFixed(3);
      // Keep overlapping previews in a stable order on touch screens.
      const depthOrder = `${compact ? touchDepth(index) : Math.round(depth * 20) + 1}`;
      if (slide.layer.style.zIndex !== depthOrder) slide.layer.style.zIndex = depthOrder;
      updateVariable(slide.art, '--folder-pack', pack.toFixed(3));
      const charge = (smooth(pack / .42) * (1 - smooth((pack - .55) / .45))).toFixed(3);
      if (slide.charge && slide.charge.style.opacity !== String(+charge)) slide.charge.style.opacity = charge;
    }

    if (!trail || !trailPath) return;
    const trailOpacity = 1 - smooth((progress - .65) / .29);
    if (!rasterTrail) updateVariable(trail, '--trail-opacity', trailOpacity.toFixed(3));
    if (pulse) pulse.style.opacity = (trailOpacity * .84).toFixed(3);
    if (trailOpacity === 0) {
      if (rasterTrail && !touchTrailCleared) rasterTrail.draw([], 0);
      touchTrailCleared = true;
      return;
    }
    const subdivisions = compact ? 2 : 3;
    const total = (slides.length - 1) * subdivisions;
    const lead = interpolate(2.25, .48, expand);
    const endSamples = compact ? 3 : 4;
    const head = Array.from({ length: endSamples }, (_, index) => sample(-lead * (1 - index / endSamples)));
    const last = slides.length - 1;
    const tail = Array.from({ length: endSamples }, (_, index) => sample(last + lead * (index + 1) / endSamples));
    const middle = Array.from({ length: total + 1 }, (_, index) => sample(index / subdivisions));
    const samples = [...head, ...middle, ...tail];
    if (pulse) {
      const { x, y } = sample(interpolate(-lead, last + lead, clamp(progress / .91)));
      pulse.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    }
    if (rasterTrail) {
      rasterTrail.draw(samples, trailOpacity);
      if (touchPreviewMode) for (const { slide, index } of touchOrder) {
        const { x, y, scale, depth, open } = project(index, slide);
        const width = slide.width * .78;
        const height = width * (9 / 16);
        rasterTrail.preview({ image: slide.image!,
          x: x + (slide.width - width * scale) / 2,
          y: y + slide.height / 2 + (slide.height * .12 - .13 * height - slide.height / 2) * scale,
          width: width * scale, height: height * scale, scale, opacity: interpolate(.54 + depth * .46, 1, open) });
      }
      touchTrailCleared = false;
      return;
    }
    trailPath.setAttribute('d', curveThrough(samples));

    const nextGradientFrame = Math.round(progress * 24);
    if (nextGradientFrame === gradientFrame) return;
    gradientFrame = nextGradientFrame;
    const anchors = trailStops.map((_, index) => sample(last * index / Math.max(1, trailStops.length - 1))).sort((a, b) => a.y - b.y);
    const topTip = Math.min(anchors[0]?.y ?? 0, head[0].y);
    const bottomTip = Math.max(anchors.at(-1)?.y ?? stageHeight, tail[tail.length - 1].y);
    tips?.[0]?.setAttribute('offset', clamp(topTip / stageHeight).toFixed(3));
    tips?.[1]?.setAttribute('offset', clamp(bottomTip / stageHeight).toFixed(3));
    trailStops.forEach((stop, index) => {
      const anchor = anchors[index];
      stop.setAttribute('offset', clamp(anchor.y / stageHeight).toFixed(3));
      stop.setAttribute('stop-opacity', interpolate(.45, 1, anchor.depth).toFixed(3));
    });
  }

  function measure() {
    needsMeasurement = true;
    requestScrollFrame();
  }

  function syncProfile() {
    const priorEnd = start + distance;
    const priorProgress = progress;
    world.toggleAttribute('data-compact-helix', isCompact());
    measure();
    if (world.dataset.helix && priorProgress === 1 && scrollY >= priorEnd && location.hash === '#project-archive') {
      grid!.scrollIntoView({ behavior: 'instant' });
    }
  }

  function onViewportResize() {
    if (Math.abs(innerWidth - stageWidth) <= 1) return;
    if (progress > 0 && progress < 1) resizePosition ??= { progress, hash: location.hash };
    measure();
  }

  function syncPreference() {
    if (!preference.matches) {
      delete world.dataset.helix;
      if (progress > 0 && progress < 1) grid!.scrollIntoView({ behavior: 'instant' });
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
  const unsubscribe = subscribeToScrollFrame(render);
  window.addEventListener('resize', onViewportResize);
  preference.addEventListener('change', syncPreference);
  mobile.addEventListener('change', syncProfile);
  touchLandscape.addEventListener('change', syncProfile);
  syncProfile();
  syncPreference();

  return () => {
    resize.disconnect();
    unsubscribe();
    window.removeEventListener('resize', onViewportResize);
    preference.removeEventListener('change', syncPreference);
    mobile.removeEventListener('change', syncProfile);
    touchLandscape.removeEventListener('change', syncProfile);
    imageLoads.abort();
    touchTrail?.remove();
    for (const caption of captions) caption.style.removeProperty('--folder-caption-opacity');
    stage.removeAttribute('data-touch-trail');
    stage.removeAttribute('data-touch-previews');
    delete world.dataset.helix;
    delete world.dataset.compactHelix;
  };
}
