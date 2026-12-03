import { useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { GraduationCap, Award } from 'lucide-react';
import { useLayerEnter } from '../context/useLayer';
import { EDUCATION_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
import './Education.css';

const Education = () => {
  const sectionRef = useRef(null);

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edu-reveal',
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

  useLayerEnter('education', runEnterAnimation);

  return (
    <section id="education" className="layer education-section" ref={sectionRef}>
      <div className="layer-scroll layer-scroll-centered">
        <div className="section-container">
          <div className="section-header edu-reveal">
            <span className="section-eyebrow">Academic &amp; Professional Grounding</span>
            <br />
            <h2 className="section-title sharp-heading premium-heading">Built On Solid Ground</h2>
            <p className="section-lead">
              Computer science rigor paired with specialized marketing certifications and public-sector recognition.
            </p>
          </div>

          <div className="edu-content">
            <div className="education edu-reveal">
              <div className="edu-col-heading">
                <GraduationCap size={20} className="edu-col-icon" />
                <h3 className="sub-heading gold-heading">Education</h3>
              </div>

              <div className="edu-card premium-card shimmer-card gold-dust-hover">
                <div className="edu-meta-row">
                  <span className="edu-period">{EDUCATION_DATA.period}</span>
                  <span className="edu-cgpa-badge">CGPA {EDUCATION_DATA.cgpa}</span>
                </div>
                <h4 className="edu-degree">{EDUCATION_DATA.degree}</h4>
                <p className="edu-institution">
                  {EDUCATION_DATA.institution} · {EDUCATION_DATA.location}
                </p>
                <p className="edu-story-note">{EDUCATION_DATA.storyNote}</p>
              </div>
            </div>

            <div className="certifications edu-reveal">
              <div className="edu-col-heading">
                <Award size={20} className="edu-col-icon" />
                <h3 className="sub-heading gold-heading">Certifications &amp; Recognition</h3>
              </div>

              <ul className="cert-list">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <li key={cert.title} className="cert-item premium-card shimmer-card gold-dust-hover">
                    <div className="cert-item-head">
                      <h4>{cert.title}</h4>
                      <span className="cert-issuer">{cert.issuer}</span>
                    </div>
                    <p>{cert.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
