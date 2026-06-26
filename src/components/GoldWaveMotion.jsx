import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './GoldWaveMotion.css';

const GoldWaveMotion = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles = [];
    const count = 24;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'wave-particle';
      container.appendChild(p);
      particles.push(p);
    }

    particles.forEach((p, i) => {
      const startX = (i / count) * 100;
      gsap.set(p, { left: `${startX}%`, bottom: '0%', opacity: 0 });

      gsap.to(p, {
        bottom: '100%',
        opacity: 1,
        duration: 2.5 + Math.random() * 2,
        repeat: -1,
        delay: Math.random() * 3,
        ease: 'none',
        onRepeat: () => {
          gsap.set(p, { left: `${Math.random() * 100}%`, bottom: '0%', opacity: 0 });
        },
      });

      gsap.to(p, {
        x: `random(-30, 30)`,
        duration: 1.5 + Math.random(),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    return () => particles.forEach((p) => p.remove());
  }, []);

  return (
    <div className="gold-wave-motion" ref={containerRef} aria-hidden="true">
      <div className="wave-line" />
    </div>
  );
};

export default GoldWaveMotion;
