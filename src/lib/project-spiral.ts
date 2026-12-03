const clamp = (value: number) => Math.min(1, Math.max(0, value));
const interpolate = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

type Point = { x: number; y: number };

function curveThrough(points: Point[]) {
  const pair = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  let path = `M${pair(points[0].x, points[0].y)}`;
  for (let index = 0; index < points.length - 1; index++) {
    const from = points[index];
    const to = points[index + 1];
    const before = points[index - 1] ?? from;
    const after = points[index + 2] ?? to;
    const exit = pair(from.x + (to.x - before.x) / 6, from.y + (to.y - before.y) / 6);
    const entry = pair(to.x - (after.x - from.x) / 6, to.y - (after.y - from.y) / 6);
    path += `C${exit} ${entry} ${pair(to.x, to.y)}`;
  }
  return path;
}

export function startProjectSpiral(world: HTMLElement) {
  const stage = world.querySelector<HTMLElement>('.archive-stage');
  const runway = world.querySelector<HTMLElement>('.archive-runway');
  const grid = world.querySelector<HTMLElement>('#project-archive');
  if (!stage || !runway || !grid) return;

  const slots = new Map(Array.from(grid.querySelectorAll<HTMLElement>('[data-folder-slot]'), (slot) => [slot.dataset.folderSlot, slot]));
  const slides = Array.from(stage.querySelectorAll<HTMLElement>('[data-spiral-project]')).flatMap((layer) => {
    const slot = slots.get(layer.dataset.spiralProject);
    const charge = layer.querySelector<HTMLElement>('.folder-transfer');
    return slot ? [{ layer, slot, charge, x: 0, y: 0, width: 0, height: 0 }] : [];
  });
  if (!slides.length) return;
  const trail = stage.querySelector<SVGSVGElement>('.spiral-trail');
  const trailPath = trail?.querySelector('path');
  const pulse = stage.querySelector<HTMLElement>('.spiral-trail-pulse');
  const trailGradient = trail?.querySelector('linearGradient');
  const trailStops = Array.from(trailGradient?.querySelectorAll('[data-trail-depth]') ?? []).slice(0, slides.length);
  const tips = trailGradient?.querySelectorAll('[data-trail-tip]');

  const preference = matchMedia('(prefers-reduced-motion: no-preference)');
  let frame = 0;
  let start = 0;
  let distance = 0;
  let stageWidth = 0;
  let stageHeight = 0;
  let progress = -1;
  let needsMeasurement = true;
  let gradientFrame = -1;

  function render() {
    frame = 0;
    if (!world.dataset.helix || document.hidden) return;
    if (needsMeasurement) {
      // Read the settled grid once. During scrolling the sticky stage and the grid are separated only by the remaining runway.
      const stageBox = stage!.getBoundingClientRect();
      const gridBox = grid!.getBoundingClientRect();
      const top = Number.parseFloat(getComputedStyle(stage!).top);
      start = world.getBoundingClientRect().top + scrollY - top;
      distance = runway!.offsetHeight;
      stageWidth = stageBox.width;
      stageHeight = stageBox.height;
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
      needsMeasurement = false;
      progress = -1;
      gradientFrame = -1;
    }
    if (!distance || !stageWidth || !stageHeight) return;

    const remaining = Math.max(0, start + distance - scrollY);
    const next = clamp(1 - remaining / distance);
    if (progress === next) return;
    progress = next;
    world.dataset.helix = progress === 1 ? 'settled' : 'active';
    if (progress === 1) return;

    grid!.style.setProperty('--folder-captions', smooth((progress - .83) / .15).toFixed(3));
    stage!.style.setProperty('--spiral-light', (1 - smooth((progress - .7) / .29)).toFixed(3));

    const compact = stageWidth <= 760;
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
      const y = interpolate(centerY, slot.y + remaining, open);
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

    for (const [index, slide] of slides.entries()) {
      const { x, y, depth, facing, open, pack, scale } = project(index, slide);
      slide.layer.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) perspective(850px) rotateY(${(facing * (compact ? -34 : -50) * (1 - open)).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      slide.layer.style.opacity = interpolate(.54 + depth * .46, 1, open).toFixed(3);
      slide.layer.style.zIndex = `${Math.round(depth * 20) + 1}`;
      slide.layer.style.setProperty('--folder-pack', pack.toFixed(3));
      if (slide.charge) slide.charge.style.opacity = (smooth(pack / .42) * (1 - smooth((pack - .55) / .45))).toFixed(3);
    }

    if (!trail || !trailPath) return;
    const trailOpacity = 1 - smooth((progress - .65) / .29);
    trail.style.setProperty('--trail-opacity', trailOpacity.toFixed(3));
    if (pulse) pulse.style.opacity = (trailOpacity * .84).toFixed(3);
    if (trailOpacity === 0) return;
    const subdivisions = compact ? 2 : 3;
    const total = (slides.length - 1) * subdivisions;
    const lead = interpolate(2.25, .48, expand);
    const endSamples = compact ? 3 : 4;
    const head = Array.from({ length: endSamples }, (_, index) => sample(-lead * (1 - index / endSamples)));
    const last = slides.length - 1;
    const tail = Array.from({ length: endSamples }, (_, index) => sample(last + lead * (index + 1) / endSamples));
    const middle = Array.from({ length: total + 1 }, (_, index) => sample(index / subdivisions));
    const samples = [...head, ...middle, ...tail];
    trailPath.setAttribute('d', curveThrough(samples));
    if (pulse) {
      const { x, y } = sample(interpolate(-lead, last + lead, clamp(progress / .91)));
      pulse.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    }

    const nextGradientFrame = Math.round(progress * 24);
    if (nextGradientFrame === gradientFrame) return;
    gradientFrame = nextGradientFrame;
    const anchors = trailStops.map((_, index) => middle[index * subdivisions]).sort((a, b) => a.y - b.y);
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

  function schedule() {
    if (frame || !world.dataset.helix || document.hidden) return;
    if (!needsMeasurement && (progress === 0 && scrollY <= start || progress === 1 && scrollY >= start + distance)) return;
    frame = requestAnimationFrame(render);
  }

  function measure() {
    needsMeasurement = true;
    schedule();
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
    render();
  }

  const resize = new ResizeObserver(measure);
  resize.observe(stage);
  resize.observe(grid);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure);
  document.addEventListener('visibilitychange', schedule);
  preference.addEventListener('change', syncPreference);
  syncPreference();

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', measure);
    document.removeEventListener('visibilitychange', schedule);
    preference.removeEventListener('change', syncPreference);
    delete world.dataset.helix;
  };
}
