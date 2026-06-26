import { useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { useLayerEnter } from '../context/ScrollContext';
import './Education.css';

const Education = () => {
  const sectionRef = useRef(null);

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.from('.edu-card', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out' });
      gsap.from('.cert-item', { x: -30, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power2.out' });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useLayerEnter('education', runEnterAnimation);

  return (
    <section id="education" className="layer education-section" ref={sectionRef}>
      <div className="layer-center">
        <div className="section-container">
          <h2 className="section-title sharp-heading premium-heading sparkle-heading gold-dust-hover">Built On Solid Ground</h2>
          <div className="edu-content">
            <div className="education">
              <h3 className="sub-heading gold-heading">Education</h3>
              <div className="edu-card premium-card shimmer-card gold-dust-hover magnetic">
                <span className="edu-period">July 2018 – June 2024</span>
                <h4 className="edu-degree">Bachelor of Engineering – Computer Science and Engineering</h4>
                <p className="edu-institution">SCAD College of Engineering and Technology, Tamil Nadu, India</p>
                <p className="edu-cgpa">CGPA: 7.8</p>
              </div>
            </div>
            <div className="certifications">
              <h3 className="sub-heading gold-heading">Certifications</h3>
              <ul className="cert-list">
                <li className="cert-item premium-card shimmer-card gold-dust-hover magnetic">
                  <h4>Digital Marketing Certification</h4>
                  <p><strong>HubSpot Academy:</strong> Inbound marketing, SEO, social media, email marketing, content strategy, and performance analytics.</p>
                </li>
                <li className="cert-item premium-card shimmer-card gold-dust-hover magnetic">
                  <h4>Digital Advertising Certification</h4>
                  <p><strong>HubSpot Academy:</strong> Digital advertising fundamentals, campaign optimization, ad strategy, and performance measurement.</p>
                </li>
                <li className="cert-item premium-card shimmer-card gold-dust-hover magnetic">
                  <h4>Product Marketing Certification</h4>
                  <p><strong>Great Learning:</strong> Product-market fit, customer personas, positioning, messaging, and go-to-market strategy.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
