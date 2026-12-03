import { useState, useCallback, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { LAYER_ORDER } from '../data/portfolioData';
import { LayerContext } from './useLayer';

export function LayerProvider({ children }) {
  const [activeSection, setActiveSection] = useState('home');
  const activeIndexRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const wheelCooldownRef = useRef(false);
  const touchStartYRef = useRef(null);

  const animateToLayer = useCallback((targetIndex) => {
    if (
      targetIndex < 0 ||
      targetIndex >= LAYER_ORDER.length ||
      targetIndex === activeIndexRef.current ||
      isTransitioningRef.current
    ) {
      return;
    }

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

    const nextScroll = nextLayer.querySelector('.layer-scroll');
    if (nextScroll) {
      nextScroll.scrollTop = 0;
    }

    gsap.set(nextLayer, {
      zIndex: 20,
      opacity: 0,
      y: direction * 54,
      scale: 1.02,
      filter: 'blur(4px)',
      pointerEvents: 'none',
    });

    gsap.set(currentLayer, { zIndex: 10 });

    const tl = gsap.timeline({
      onComplete: () => {
        layers.forEach((layer, i) => {
          if (i !== targetIndex) {
            gsap.set(layer, {
              zIndex: 1,
              opacity: 0,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              pointerEvents: 'none',
            });
          }
        });
        gsap.set(nextLayer, { zIndex: 10, pointerEvents: 'auto', filter: 'blur(0px)' });
        activeIndexRef.current = targetIndex;
        setActiveSection(LAYER_ORDER[targetIndex]);
        isTransitioningRef.current = false;
      },
    });

    tl.to(
      currentLayer,
      {
        opacity: 0,
        y: direction * -44,
        scale: 0.96,
        filter: 'blur(4px)',
        duration: 0.62,
        ease: 'power3.inOut',
      },
      0
    );

    tl.to(
      nextLayer,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.72,
        ease: 'power3.out',
        onStart: () => {
          gsap.set(nextLayer, { pointerEvents: 'auto' });
        },
      },
      0.1
    );
  }, []);

  const goToSection = useCallback(
    (id) => {
      const cleanId = id.replace('#', '');
      const index = LAYER_ORDER.indexOf(cleanId);
      if (index !== -1) animateToLayer(index);
    },
    [animateToLayer]
  );

  useEffect(() => {
    const layers = gsap.utils.toArray('.layer');
    layers.forEach((layer, i) => {
      gsap.set(layer, {
        opacity: i === 0 ? 1 : 0,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        zIndex: i === 0 ? 10 : 1,
        pointerEvents: i === 0 ? 'auto' : 'none',
      });
    });
  }, []);

  useEffect(() => {
    const stepWithBoundaryCheck = (deltaY, preventFn) => {
      if (wheelCooldownRef.current || isTransitioningRef.current) {
        preventFn?.();
        return;
      }

      const currentLayer = document.getElementById(LAYER_ORDER[activeIndexRef.current]);
      const scrollable = currentLayer?.querySelector('.layer-scroll');

      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 10) {
        const atTop = scrollable.scrollTop <= 2;
        const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;

        if (deltaY > 0 && !atBottom) return;
        if (deltaY < 0 && !atTop) return;
      }

      preventFn?.();

      const nextIndex = deltaY > 0 ? activeIndexRef.current + 1 : activeIndexRef.current - 1;
      if (nextIndex >= 0 && nextIndex < LAYER_ORDER.length) {
        wheelCooldownRef.current = true;
        animateToLayer(nextIndex);
        setTimeout(() => {
          wheelCooldownRef.current = false;
        }, 780);
      }
    };

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) < 4) return;
      stepWithBoundaryCheck(e.deltaY, () => e.preventDefault());
    };

    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        stepWithBoundaryCheck(1, () => e.preventDefault());
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        stepWithBoundaryCheck(-1, () => e.preventDefault());
      }
    };

    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = (e) => {
      if (touchStartYRef.current === null || e.changedTouches.length === 0) return;
      const deltaY = touchStartYRef.current - e.changedTouches[0].clientY;
      touchStartYRef.current = null;
      if (Math.abs(deltaY) < 48) return;
      stepWithBoundaryCheck(deltaY);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [animateToLayer]);

  return (
    <LayerContext.Provider value={{ activeSection, goToSection, animateToLayer }}>
      {children}
    </LayerContext.Provider>
  );
}
