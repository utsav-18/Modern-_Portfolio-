export function focusSection(hash: string) {
  requestAnimationFrame(() => {
    const heading = document.getElementById(hash.slice(1))?.querySelector<HTMLElement>('h2, h3');
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  });
}
