import { useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { useLayerEnter } from '../context/ScrollContext';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-text p', { y: 40, opacity: 0, duration: 1, stagger: 0.25, ease: 'power3.out' });
      gsap.from('.stats-box', { y: 50, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power4.out' });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useLayerEnter('about', runEnterAnimation);

  return (
    <section id="about" className="layer about-section" ref={sectionRef}>
      <div className="layer-center">
        <div className="section-container">
          <h2 className="section-title sharp-heading premium-heading sparkle-heading gold-dust-hover">Behind The Build</h2>
          <div className="about-content">
            <div className="about-text">
              <p>I am a Digital Marketing Specialist with a proven track record of orchestrating demand generation, lead acquisition, and driving measurable business growth. Over the last 4+ years, I have architected data-driven marketing strategies that significantly impact the bottom line.</p>
              <p>My expertise spans across the entire marketing funnel—from building global Go-To-Market (GTM) strategies to implementing complex CRM workflows and marketing automation. I excel at translating AI-driven insights into continuous optimization strategies, ensuring every campaign performs at its peak.</p>
            </div>
            <div className="stats-container">
              {[
                ['30-50%', 'Engagement Boost'],
                ['25%+', 'Conversion Rate Increase'],
                ['$2M+', 'Qualified Pipeline'],
                ['40%+', 'Email Open Rate Lift'],
              ].map(([num, label]) => (
                <div key={label} className="stats-box premium-card shimmer-card gold-dust-hover">
                  <h3 className="stats-number gold-heading">{num}</h3>
                  <p className="stats-label">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
