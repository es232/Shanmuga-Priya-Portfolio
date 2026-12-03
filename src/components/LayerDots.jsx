import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useLayer } from '../context/useLayer';
import { LAYER_ORDER, LAYER_LABELS } from '../data/portfolioData';

const LayerDots = () => {
  const { activeSection, goToSection } = useLayer();
  const dotsRef = useRef([]);

  useEffect(() => {
    dotsRef.current.forEach((dot, i) => {
      if (!dot) return;
      gsap.to(dot, {
        scale: LAYER_ORDER[i] === activeSection ? 1.35 : 1,
        duration: 0.35,
        ease: 'power2.out',
      });
    });
  }, [activeSection]);

  return (
    <nav className="layer-dots" aria-label="Section navigation">
      {LAYER_ORDER.map((id, i) => (
        <div key={id} className="layer-dot-item">
          <span className="layer-dot-label">{LAYER_LABELS[id]}</span>
          <button
            ref={(el) => {
              dotsRef.current[i] = el;
            }}
            className={`layer-dot magnetic ${activeSection === id ? 'active' : ''}`}
            onClick={() => goToSection(id)}
            aria-label={`Go to ${LAYER_LABELS[id]}`}
          />
        </div>
      ))}
    </nav>
  );
};

export default LayerDots;
