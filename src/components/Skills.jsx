import { useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { useLayerEnter } from '../context/useLayer';
import { SKILLS_DATA, TOOL_GROUPS } from '../data/portfolioData';
import './Skills.css';

const Skills = () => {
  const sectionRef = useRef(null);

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useLayerEnter('skills', runEnterAnimation);

  return (
    <section id="skills" className="layer skills-section" ref={sectionRef}>
      <div className="layer-scroll">
        <div className="layer-inner">
          <div className="section-header skill-reveal">
            <span className="section-eyebrow">Capabilities &amp; Craft</span>
            <br />
            <h2 className="section-title sharp-heading premium-heading">Strategic Disciplines &amp; Stack</h2>
            <p className="section-lead">
              Eight core marketing capabilities paired with the prospecting, advertising, deliverability, analytics, and web platforms used to execute them end-to-end.
            </p>
          </div>

          <div className="skills-showcase">
            {SKILLS_DATA.map((skill, idx) => (
              <div
                key={skill.category}
                className="skill-category premium-card shimmer-card gold-dust-hover skill-reveal"
              >
                <div className="skill-card-head">
                  <span className="skill-index">0{idx + 1}</span>
                  <div>
                    <h3 className="skill-category-title gold-heading">{skill.category}</h3>
                    <p className="skill-category-desc">{skill.description}</p>
                  </div>
                </div>
                <div className="skill-tags-inner">
                  {skill.items.map((item) => (
                    <span className="skill-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="tool-stage skill-reveal">
            <div className="tool-stage-header">
              <span className="section-eyebrow">Tools &amp; Platforms</span>
              <h3 className="tool-stage-title">The Everyday Stack</h3>
            </div>
            <div className="tool-grid">
              {TOOL_GROUPS.map((group) => (
                <div key={group.label} className="tool-group premium-card shimmer-card">
                  <h4 className="tool-group-title">{group.label}</h4>
                  <div className="skill-tags-inner">
                    {group.items.map((item) => (
                      <span className="skill-tag tool-tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
