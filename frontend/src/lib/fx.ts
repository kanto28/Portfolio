// Petits effets « cute » faits à la main, sans librairie.
// Tous s'arrêtent si le système demande moins de mouvement.

const SPARKLE =
  '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 1.5C13 8 16 11 22.5 12 16 13 13 16 12 22.5 11 16 8 13 1.5 12 8 11 11 8 12 1.5Z" fill="currentColor"/></svg>';
const HEART =
  '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 5 6.6 5c2 0 3.4 1.1 4.4 2.6C12 6.1 13.4 5 15.4 5 18.8 5 21 8.3 19.5 11.8 17.5 16.4 12 21 12 21z" fill="currentColor"/></svg>';

const COLORS = ['#F2C14E', '#F4B6C4', '#E07A6E', '#E8A3B5', '#C9B3D4'];

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

/** Petite explosion d'étincelles et de cœurs autour d'un point (clic sur un bouton…). */
export function burst(x: number, y: number, count = 10) {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const distance = 38 + Math.random() * 46;
    const size = 9 + Math.random() * 9;
    el.className = 'fx-particle';
    el.innerHTML = Math.random() > 0.35 ? SPARKLE : HEART;
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px;color:${pick(COLORS)};--dx:${Math.cos(angle) * distance}px;--dy:${Math.sin(angle) * distance}px;--rot:${Math.random() * 180 - 90}deg`;
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }
}

/** Traînée d'étincelles qui suit la souris dans un conteneur. Renvoie la fonction de nettoyage. */
export function sparkleTrail(container: HTMLElement): () => void {
  if (prefersReducedMotion()) return () => {};
  let lastX = 0;
  let lastY = 0;
  let lastTime = 0;

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const now = performance.now();
    const moved = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (now - lastTime < 45 || moved < 22) return;
    lastX = e.clientX;
    lastY = e.clientY;
    lastTime = now;

    const rect = container.getBoundingClientRect();
    const el = document.createElement('span');
    const size = 8 + Math.random() * 10;
    el.className = 'fx-trail';
    el.innerHTML = Math.random() > 0.2 ? SPARKLE : HEART;
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;width:${size}px;height:${size}px;color:${pick(COLORS)};--drift:${Math.random() * 30 - 15}px`;
    container.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  };

  container.addEventListener('pointermove', onMove);
  return () => container.removeEventListener('pointermove', onMove);
}
