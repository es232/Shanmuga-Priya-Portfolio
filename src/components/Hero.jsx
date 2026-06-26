import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useLayer } from '../context/ScrollContext';
import './Hero.css';

const splitText = (text) =>
  text.split('').map((char, i) => (
    <span key={i} className="char" style={{ display: 'inline-block' }}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

const Hero = () => {
  const contentRef = useRef(null);
  const { goToSection } = useLayer();

  useEffect(() => {
    const btn = contentRef.current?.querySelector('.magnetic-btn');
    const onMove = (e) => {
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      gsap.to(btn, {
        x: (e.clientX - rect.left - rect.width / 2) * 0.4,
        y: (e.clientY - rect.top - rect.height / 2) * 0.4,
        duration: 0.3,
        ease: 'power2.out',
      });
    };
    const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    if (btn) {
      btn.addEventListener('mousemove', onMove);
      btn.addEventListener('mouseleave', onLeave);
    }

    const tl = gsap.timeline({ delay: 0.3 });
    tl.from('.hero-badge', { y: 20, opacity: 0, duration: 1, ease: 'power3.out' })
      .from('.char', { y: 100, opacity: 0, duration: 1.2, stagger: 0.02, ease: 'power4.out' }, '-=0.5')
      .from('.hero-subtitle', { y: 20, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.4')
      .from('.magnetic-btn', { scale: 0, opacity: 0, duration: 1, ease: 'back.out(1.7)' }, '-=0.3')
      .from('.hero-bg-glow', { scale: 0.8, opacity: 0, duration: 1.5, ease: 'power2.out' }, '-=1.2');

    return () => {
      if (btn) {
        btn.removeEventListener('mousemove', onMove);
        btn.removeEventListener('mouseleave', onLeave);
      }
      tl.kill();
    };
  }, []);

  return (
    <section id="home" className="layer hero-section" ref={contentRef}>
      <div className="hero-bg-glow" aria-hidden="true" />
      <div className="layer-center">
        <div className="section-container hero-container">
          <div className="hero-content">
            <div className="hero-badge">Digital Marketing Specialist</div>
            <h1 className="hero-title sparkle-heading gold-dust-hover">
              <div className="line gradient-text">{splitText('Driving Demand.')}</div>
              <div className="line gradient-text">{splitText('Scaling Growth.')}</div>
              <div className="line gradient-text">{splitText('Delivering ROI.')}</div>
            </h1>
            <p className="hero-subtitle">
              I am Shanmuga Priya G, leveraging 4+ years of experience to architect full-funnel demand generation, marketing automation, and measurable business growth.
            </p>
            <div className="hero-cta">
              <a href="#about" onClick={(e) => { e.preventDefault(); goToSection('about'); }} className="magnetic-btn btn-primary shine-btn gold-dust-hover">
                Explore My Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
