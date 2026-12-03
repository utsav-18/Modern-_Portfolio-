import gsap from 'gsap';
import Lenis from 'lenis';

export function startMotion() {
  const environment = gsap.matchMedia();
  environment.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 761px)', () => {
    const lenis = new Lenis({ autoRaf: true, smoothWheel: true, lerp: 0.16 });
    return () => lenis.destroy();
  });
  return () => environment.revert();
}
