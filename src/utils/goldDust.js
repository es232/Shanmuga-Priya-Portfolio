import { gsap } from 'gsap';

const SIZES = ['dust-sm', 'dust-md', 'dust-lg'];

export function emitGoldDust(x, y, count = 8, spread = 60) {
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    const sizeClass = SIZES[Math.floor(Math.random() * SIZES.length)];
    particle.className = `sparkle-particle ${sizeClass}`;
    document.body.appendChild(particle);

    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * spread + 10;
    const offsetX = Math.cos(angle) * dist;
    const offsetY = Math.sin(angle) * dist;

    gsap.fromTo(
      particle,
      {
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        opacity: 1,
        scale: Math.random() * 0.8 + 0.4,
      },
      {
        x: x + offsetX,
        y: y + offsetY - Math.random() * 30,
        opacity: 0,
        scale: 0,
        duration: 0.6 + Math.random() * 0.5,
        ease: 'power2.out',
        onComplete: () => particle.remove(),
      }
    );
  }
}

export function attachGoldDustHover(selector = '.gold-dust-hover') {
  const handler = (e) => emitGoldDust(e.clientX, e.clientY, 10, 50);
  const elements = document.querySelectorAll(selector);
  elements.forEach((el) => el.addEventListener('mouseenter', handler));
  return () => elements.forEach((el) => el.removeEventListener('mouseenter', handler));
}
