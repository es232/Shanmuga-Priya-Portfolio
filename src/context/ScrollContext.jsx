import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const LayerContext = createContext(null);

export const LAYER_ORDER = ['home', 'about', 'experience', 'skills', 'education', 'contact'];

export const NAV_LINKS = [
  { id: 'about', label: 'The Story' },
  { id: 'experience', label: 'The Journey' },
  { id: 'skills', label: 'Capabilities' },
  { id: 'education', label: 'Foundations' },
  { id: 'contact', label: 'Connect' },
];

export const SOCIAL_LINKS = {
  email: 'mailto:shanmugapriyaguruu@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shanmugapriya-gurusankarvannamuthu/',
  behance: 'https://www.behance.net/shanmugapriyag',
};

export function LayerProvider({ children }) {
  const [activeSection, setActiveSection] = useState('home');
  const activeIndexRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const wheelCooldownRef = useRef(false);

  const animateToLayer = useCallback((targetIndex) => {
    if (
      targetIndex < 0 ||
      targetIndex >= LAYER_ORDER.length ||
      targetIndex === activeIndexRef.current ||
      isTransitioningRef.current
    ) return;

    isTransitioningRef.current = true;
    const currentIndex = activeIndexRef.current;
    const direction = targetIndex > currentIndex ? 1 : -1;

    const layers = gsap.utils.toArray('.layer');
    const currentLayer = layers[currentIndex];
    const nextLayer = layers[targetIndex];

    if (!currentLayer || !nextLayer) {
      isTransitioningRef.current = false;
      return;
    }

    gsap.set(nextLayer, {
      zIndex: 20,
      opacity: 0,
      y: direction * 80,
      scale: 1.04,
      pointerEvents: 'none',
    });

    gsap.set(currentLayer, { zIndex: 10 });

    const tl = gsap.timeline({
      onComplete: () => {
        layers.forEach((layer, i) => {
          if (i !== targetIndex) {
            gsap.set(layer, { zIndex: 1, opacity: 0, y: 0, scale: 1, pointerEvents: 'none' });
          }
        });
        gsap.set(nextLayer, { zIndex: 10, pointerEvents: 'auto' });
        activeIndexRef.current = targetIndex;
        setActiveSection(LAYER_ORDER[targetIndex]);
        isTransitioningRef.current = false;
      },
    });

    tl.to(currentLayer, {
      opacity: 0,
      y: direction * -60,
      scale: 0.94,
      filter: 'blur(6px)',
      duration: 0.9,
      ease: 'power3.inOut',
    }, 0);

    tl.to(nextLayer, {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      duration: 1,
      ease: 'power3.out',
      onStart: () => {
        gsap.set(nextLayer, { pointerEvents: 'auto' });
      },
    }, 0.15);
  }, []);

  const goToSection = useCallback((id) => {
    const cleanId = id.replace('#', '');
    const index = LAYER_ORDER.indexOf(cleanId);
    if (index !== -1) animateToLayer(index);
  }, [animateToLayer]);

  useEffect(() => {
    const layers = gsap.utils.toArray('.layer');
    layers.forEach((layer, i) => {
      gsap.set(layer, {
        opacity: i === 0 ? 1 : 0,
        y: 0,
        scale: 1,
        zIndex: i === 0 ? 10 : 1,
        pointerEvents: i === 0 ? 'auto' : 'none',
      });
    });
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      if (wheelCooldownRef.current || isTransitioningRef.current) {
        e.preventDefault();
        return;
      }

      const currentLayer = document.getElementById(LAYER_ORDER[activeIndexRef.current]);
      const scrollable = currentLayer?.querySelector('.layer-scroll');

      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 10) {
        const atTop = scrollable.scrollTop <= 2;
        const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;

        if (e.deltaY > 0 && !atBottom) return;
        if (e.deltaY < 0 && !atTop) return;
      }

      e.preventDefault();

      const nextIndex = e.deltaY > 0
        ? activeIndexRef.current + 1
        : activeIndexRef.current - 1;

      if (nextIndex >= 0 && nextIndex < LAYER_ORDER.length) {
        wheelCooldownRef.current = true;
        animateToLayer(nextIndex);
        setTimeout(() => { wheelCooldownRef.current = false; }, 1100);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [animateToLayer]);

  return (
    <LayerContext.Provider value={{ activeSection, goToSection, animateToLayer }}>
      {children}
    </LayerContext.Provider>
  );
}

export function useLayer() {
  const ctx = useContext(LayerContext);
  if (!ctx) throw new Error('useLayer must be used within LayerProvider');
  return ctx;
}

export const useScroll = useLayer;

export function useLayerEnter(layerId, animateFn) {
  const { activeSection } = useLayer();
  const cleanupRef = useRef(null);

  useEffect(() => {
    if (activeSection === layerId) {
      cleanupRef.current?.();
      cleanupRef.current = animateFn?.() || null;
    }
    return () => cleanupRef.current?.();
  }, [activeSection, layerId, animateFn]);
}
