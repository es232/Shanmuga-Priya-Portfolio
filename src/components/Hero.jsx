import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useLayer } from '../context/useLayer';
import { HERO_DATA } from '../data/portfolioData';
import './Hero.css';

const Hero = () => {
  const contentRef = useRef(null);
  const { goToSection } = useLayer();

  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;

    const btn = root.querySelector('.magnetic-btn');
    const onMove = (e) => {
      const rect = btn.getBoundingClientRect();
      gsap.to(btn, {
        x: (e.clientX - rect.left - rect.width / 2) * 0.2,
        y: (e.clientY - rect.top - rect.height / 2) * 0.2,
        duration: 0.3,
        ease: 'power2.out',
      });
    };
    const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.35)' });
    btn?.addEventListener('mousemove', onMove);
    btn?.addEventListener('mouseleave', onLeave);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: 'power3.out',
          delay: 0.08,
          clearProps: 'transform,opacity',
        }
      );
    }, root);

    return () => {
      btn?.removeEventListener('mousemove', onMove);
      btn?.removeEventListener('mouseleave', onLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section id="home" className="layer hero-section" ref={contentRef}>
      <div className="layer-scroll layer-scroll-centered">
        <div className="section-container hero-grid">
          <div className="hero-content">
            <p className="hero-kicker hero-reveal">{HERO_DATA.eyebrow}</p>

            <div className="hero-identity hero-reveal">
              <h1 className="hero-name">{HERO_DATA.name}</h1>
              <div className="hero-rule" aria-hidden="true" />
            </div>

            <h2 className="hero-lines hero-reveal" aria-label="Driving Demand. Scaling Growth. Delivering ROI.">
              {HERO_DATA.taglineLines.map((line) => (
                <span key={line.text} className={`hero-line ${line.tone}`}>
                  {line.text}
                </span>
              ))}
            </h2>

            <p className="hero-subtitle hero-reveal">{HERO_DATA.summary}</p>

            <div className="hero-actions hero-reveal">
              <button
                type="button"
                onClick={() => goToSection('about')}
                className="magnetic-btn hero-cta-primary shine-btn gold-dust-hover"
              >
                <span>Enter the Story</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                onClick={() => goToSection('experience')}
                className="hero-cta-secondary gold-dust-hover"
              >
                <span>Explore Experience</span>
              </button>
            </div>
          </div>

          <aside className="hero-ledger premium-card shimmer-card hero-reveal" aria-label="Career Highlights">
            <div className="ledger-header">
              <div>
                <p className="ledger-eyebrow">{HERO_DATA.ledgerTitle}</p>
                <p className="ledger-subtitle">{HERO_DATA.ledgerSubtitle}</p>
              </div>
              <span className="ledger-status">
                <span className="ledger-dot" />
                Live Impact
              </span>
            </div>

            <div className="ledger-metrics">
              {HERO_DATA.ledgerMetrics.map((metric) => (
                <div key={metric.label} className="ledger-stat">
                  <span className="ledger-value">{metric.value}</span>
                  <span className="ledger-label">{metric.label}</span>
                  <span className="ledger-detail">{metric.detail}</span>
                </div>
              ))}
            </div>

            <div className="ledger-footer">
              <span className="ledger-regions-label">Global Footprint</span>
              <div className="ledger-regions">
                {HERO_DATA.regions.map((region) => (
                  <span key={region} className="region-pill">
                    {region}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <button
          type="button"
          className="hero-scroll-cue hero-reveal"
          onClick={() => goToSection('about')}
          aria-label="Scroll to The Story"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={14} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
