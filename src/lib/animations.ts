import gsap from 'gsap';
import Lenis from 'lenis';

export function startMotion(root: HTMLElement) {
  const environment = gsap.matchMedia();
  environment.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 761px)', () => {
    const lenis = new Lenis({ autoRaf: true, smoothWheel: true, lerp: 0.16 });
    const projects = root.querySelector('#projects');
    let active: { preview: HTMLElement; context: gsap.Context; move: (x: number, y: number) => void } | undefined;

    const clearPreview = () => {
      active?.context.revert();
      active = undefined;
    };

    const movePreview = (event: Event) => {
      if (!(event instanceof PointerEvent) || event.pointerType !== 'mouse') return;
      const preview = event.target instanceof Element ? event.target.closest<HTMLElement>('.work-preview') : null;
      if (!preview) {
        clearPreview();
        return;
      }
      if (!active || active.preview !== preview) {
        clearPreview();
        const context = gsap.context(() => undefined, preview);
        const { rotateX, rotateY } = context.add(() => ({
          rotateX: gsap.quickTo(preview, 'rotationX', { duration: 0.32 }),
          rotateY: gsap.quickTo(preview, 'rotationY', { duration: 0.32 }),
        }));
        active = { preview, context, move: (x, y) => { rotateX(-y * 3); rotateY(x * 3); } };
      }
      const { left, top, width, height } = preview.getBoundingClientRect();
      active.move((event.clientX - left) / width - 0.5, (event.clientY - top) / height - 0.5);
    };

    projects?.addEventListener('pointermove', movePreview, { passive: true });
    projects?.addEventListener('pointerleave', clearPreview);
    projects?.addEventListener('pointerdown', clearPreview);
    document.addEventListener('visibilitychange', clearPreview);

    return () => {
      projects?.removeEventListener('pointermove', movePreview);
      projects?.removeEventListener('pointerleave', clearPreview);
      projects?.removeEventListener('pointerdown', clearPreview);
      document.removeEventListener('visibilitychange', clearPreview);
      clearPreview();
      lenis.destroy();
    };
  });
  return () => environment.revert();
}
