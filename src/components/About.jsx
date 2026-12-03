import { useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { useLayerEnter } from '../context/useLayer';
import { ABOUT_DATA } from '../data/portfolioData';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useLayerEnter('about', runEnterAnimation);

  return (
    <section id="about" className="layer about-section" ref={sectionRef}>
      <div className="layer-scroll layer-scroll-centered">
        <div className="section-container">
          <div className="section-header about-reveal">
            <span className="section-eyebrow">Executive Story</span>
            <br />
            <h2 className="section-title sharp-heading premium-heading">{ABOUT_DATA.title}</h2>
            <p className="section-lead">{ABOUT_DATA.subtitle}</p>
          </div>

          <div className="about-content">
            <div className="about-text">
              {ABOUT_DATA.paragraphs.map((para, idx) => (
                <p key={idx} className={`about-reveal ${idx === 0 ? 'about-lead-para' : ''}`}>
                  {para}
                </p>
              ))}
            </div>

            <div className="stats-container">
              {ABOUT_DATA.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="stats-box premium-card shimmer-card gold-dust-hover about-reveal"
                >
                  <h3 className="stats-number">{stat.value}</h3>
                  <p className="stats-label">{stat.label}</p>
                  <p className="stats-caption">{stat.caption}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-pillars">
            {ABOUT_DATA.pillars.map((pillar) => (
              <div key={pillar.num} className="pillar-card premium-card shimmer-card about-reveal">
                <span className="pillar-num">{pillar.num}</span>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-body">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
