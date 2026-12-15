import { gsap, ScrollTrigger, prefersReducedMotion } from '@shared/lib/animations';

const FLAKES = 42;

function createFlake(layer: HTMLElement): HTMLElement {
  const flake = document.createElement('span');
  flake.className = 'christmas__flake';
  const size = gsap.utils.random(3, 9);
  flake.style.width = `${size}px`;
  flake.style.height = `${size}px`;
  flake.style.left = `${gsap.utils.random(0, 100)}%`;
  flake.style.opacity = String(gsap.utils.random(0.35, 0.95));
  layer.appendChild(flake);
  return flake;
}

function startSnow(layer: HTMLElement, height: number): void {
  for (let i = 0; i < FLAKES; i++) {
    const flake = createFlake(layer);
    gsap.set(flake, { y: -20 });
    gsap.to(flake, {
      y: height + 20,
      duration: gsap.utils.random(6, 12),
      ease: 'none',
      repeat: -1,
      delay: gsap.utils.random(0, 8),
    });
    gsap.to(flake, {
      x: gsap.utils.random(-40, 40),
      duration: gsap.utils.random(2.5, 5),
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
  }
}

export function initChristmasAnimations(root: HTMLElement): void {
  const layer = root.querySelector<HTMLElement>('[data-snow]');
  const lights = root.querySelectorAll<SVGElement>('[data-light]');
  if (!layer || prefersReducedMotion()) return;

  lights.forEach((light, index) => {
    gsap.to(light, {
      opacity: gsap.utils.random(0.35, 0.6),
      duration: gsap.utils.random(0.8, 1.6),
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      delay: (index % 7) * 0.18,
    });
  });

  let started = false;
  ScrollTrigger.create({
    trigger: root,
    start: 'top 70%',
    once: true,
    onEnter: () => {
      if (started) return;
      started = true;
      startSnow(layer, root.offsetHeight);
      gsap.from(layer, { autoAlpha: 0, duration: 1.2, ease: 'power1.out' });
    },
  });
}
