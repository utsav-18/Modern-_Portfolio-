type ScrollUpdate = (scrollTop: number, viewportHeight: number) => void;

const subscribers = new Set<ScrollUpdate>();
let frame = 0;

export function requestScrollFrame() {
  if (frame || !subscribers.size || document.hidden) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const scrollTop = window.scrollY;
    const viewportHeight = window.innerHeight;
    for (const update of subscribers) update(scrollTop, viewportHeight);
  });
}

export function subscribeToScrollFrame(update: ScrollUpdate) {
  if (!subscribers.size) {
    window.addEventListener('scroll', requestScrollFrame, { passive: true });
    document.addEventListener('visibilitychange', requestScrollFrame);
  }
  subscribers.add(update);
  requestScrollFrame();

  return () => {
    subscribers.delete(update);
    if (subscribers.size) return;
    window.removeEventListener('scroll', requestScrollFrame);
    document.removeEventListener('visibilitychange', requestScrollFrame);
    cancelAnimationFrame(frame);
    frame = 0;
  };
}
