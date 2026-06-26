import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useLayer, LAYER_ORDER } from '../context/ScrollContext';
import './LayerDots.css';

const LayerDots = () => {
  const { activeSection, goToSection } = useLayer();
  const dotsRef = useRef([]);

  useEffect(() => {
    dotsRef.current.forEach((dot, i) => {
      if (!dot) return;
      gsap.to(dot, {
        scale: LAYER_ORDER[i] === activeSection ? 1.4 : 1,
        duration: 0.4,
        ease: 'power2.out',
      });
    });
  }, [activeSection]);

  return (
    <nav className="layer-dots" aria-label="Section navigation">
      {LAYER_ORDER.map((id) => (
        <button
          key={id}
          ref={(el) => { dotsRef.current[LAYER_ORDER.indexOf(id)] = el; }}
          className={`layer-dot magnetic ${activeSection === id ? 'active' : ''}`}
          onClick={() => goToSection(id)}
          aria-label={`Go to ${id}`}
        />
      ))}
    </nav>
  );
};

export default LayerDots;
