import { gsap, prefersReducedMotion } from '@shared/lib/animations';

export function initHeroAnimations(root: HTMLElement): void {
  const media = root.querySelector<HTMLElement>('[data-hero-media]');
  const content = root.querySelector<HTMLElement>('[data-hero-content]');
  if (!media || !content || prefersReducedMotion()) return;

  const scrub = { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 };
  gsap.to(media, { yPercent: 18, ease: 'none', scrollTrigger: scrub });
  gsap.to(content, { yPercent: -25, autoAlpha: 0, ease: 'none', scrollTrigger: scrub });
}
