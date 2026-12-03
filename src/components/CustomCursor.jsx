import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { emitGoldDust } from '../utils/goldDust';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    let isHovering = false;

    const onMouseMove = (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.12, ease: 'power2.out' });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.25, ease: 'power2.out' });

      if (isHovering && Math.random() > 0.85) {
        emitGoldDust(e.clientX, e.clientY, 2, 32);
      }
    };

    const onEnter = (e) => {
      isHovering = true;
      cursor?.classList.add('hover');
      ring?.classList.add('hover');
      emitGoldDust(e.clientX, e.clientY, 8, 46);
    };

    const onLeave = () => {
      isHovering = false;
      cursor?.classList.remove('hover');
      ring?.classList.remove('hover');
    };

    const onDustHover = (e) => emitGoldDust(e.clientX, e.clientY, 10, 52);

    window.addEventListener('mousemove', onMouseMove);

    const attach = () => {
      document.querySelectorAll('a, button, .magnetic, input, textarea, .gold-dust-hover').forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });

      document.querySelectorAll('.section-title, .shimmer-card, .skill-tag').forEach((el) => {
        el.removeEventListener('mouseenter', onDustHover);
        el.addEventListener('mouseenter', onDustHover);
      });
    };

    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });
    const timer = setTimeout(attach, 350);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div className="custom-cursor-ring" ref={ringRef} />
      <div className="custom-cursor" ref={cursorRef} />
    </>
  );
};

export default CustomCursor;
