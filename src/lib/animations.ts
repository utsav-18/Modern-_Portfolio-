import gsap from 'gsap';
import Lenis from 'lenis';

export function startMotion(root: HTMLElement) {
  const environment = gsap.matchMedia();
  environment.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 761px)', () => {
    // Wheel smoothing leaves native anchors, browser history, and focus handling intact.
    const lenis = new Lenis({ autoRaf: true, smoothWheel: true, lerp: 0.16 });

    const elements = root.querySelectorAll<HTMLElement>('[data-magnetic], .work-preview');
    const cleanup = Array.from(elements, (element) => {
      const preview = element.classList.contains('work-preview');
      const x = gsap.quickTo(element, preview ? 'rotationY' : 'x', { duration: 0.4 });
      const y = gsap.quickTo(element, preview ? 'rotationX' : 'y', { duration: 0.4 });
      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const box = element.getBoundingClientRect();
        const horizontal = (event.clientX - box.left) / box.width - 0.5;
        const vertical = (event.clientY - box.top) / box.height - 0.5;
        x(horizontal * (preview ? 5 : 12));
        y(vertical * (preview ? -5 : 8));
      };
      const onLeave = () => { x(0); y(0); };
      element.addEventListener('pointermove', onMove, { passive: true });
      element.addEventListener('pointerleave', onLeave);
      return () => {
        element.removeEventListener('pointermove', onMove);
        element.removeEventListener('pointerleave', onLeave);
      };
    });

    return () => {
      lenis.destroy();
      cleanup.forEach((remove) => remove());
    };
  });
  return () => environment.revert();
}
