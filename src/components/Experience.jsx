import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { useLayerEnter } from '../context/ScrollContext';
import './Experience.css';

const experiences = [
  {
    chapter: '01',
    role: 'Digital Marketing Strategist / Growth Lead',
    company: 'Krion Consulting',
    period: 'Jun 2025 – Apr 2026',
    story: 'Built the entire demand generation engine from zero — turning a consulting firm into a pipeline-generating growth machine across APAC and MENA.',
    contributions: [
      'Architected a full-funnel demand generation framework, generating 550+ MQLs within 6 months',
      'Designed and executed a global Go-To-Market strategy across APAC and MENA regions',
      'Implemented CRM automation, increasing SQL-to-deal conversion rates by 25%+',
      'Built a $2M+ qualified sales pipeline from a zero baseline',
    ],
    highlight: 'From blank canvas to $2M pipeline — proof that strategy and execution belong in the same hands.',
  },
  {
    chapter: '02',
    role: 'Digital Marketing Manager (Freelance)',
    company: 'RSVP Chlorotech',
    period: 'Freelance',
    industry: 'Water Treatment & Industrial Solutions',
    story: 'Handled complete digital marketing ownership for lead generation and brand visibility in the industrial water treatment sector.',
    contributions: [
      'Planned and executed lead generation strategies',
      'Managed email marketing campaigns and automation flows',
      'Created ad creatives and campaign assets',
      'Supported inbound leads with structured follow-ups',
      'Worked with business teams to align marketing with revenue goals',
    ],
    highlight: 'Hands-on execution with real industrial clients — not classroom theory.',
  },
  {
    chapter: '03',
    role: 'Digital Marketing Executive',
    company: 'Cloud Designs Pvt. Ltd.',
    period: 'Jan 2024 – Mar 2025',
    story: 'Drove integrated digital growth across SEO, paid media, and social — turning fragmented campaigns into a cohesive revenue engine.',
    contributions: [
      'Optimized Google Ads and Meta Ads campaigns, improving CTR by 25–30%',
      'Increased organic website traffic by 25–35% through 50+ high-intent keywords',
      'Executed integrated initiatives across SEO, paid advertising, and social media',
    ],
    highlight: 'When every channel works together, growth compounds faster than any single tactic alone.',
  },
  {
    chapter: '04',
    role: 'Email Marketing & Deliverability Specialist',
    company: 'Webberax',
    period: 'Jun 2022 – Nov 2023',
    story: 'Mastered the invisible art of inbox placement — where technical infrastructure meets creative storytelling.',
    contributions: [
      'Executed 40+ segmented and personalized email marketing campaigns',
      'Configured SPF, DKIM, and DMARC for enterprise deliverability',
      'Optimized PowerMTA servers, achieving near-perfect inbox placement',
    ],
    highlight: 'The best email never sent is the one that lands in spam — deliverability is a superpower.',
  },
  {
    chapter: '05',
    role: 'Geospatial Analytics Intern',
    company: 'Thazhal Geospatial Analytics',
    period: 'Nov 2022 – Dec 2022',
    story: 'Transformed raw government land records into structured, accessible data — my first taste of precision-driven impact.',
    contributions: [
      'Digitized and validated 1,000+ government land records for Tirunelveli District',
      'Improved data accuracy, accessibility, and reporting efficiency',
    ],
    highlight: 'Every career begins with meticulous work — and the discipline to get details right.',
  },
];

const Experience = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(lineRef.current, { scaleY: 0 }, { scaleY: 1, duration: 1, ease: 'power2.out', transformOrigin: 'top center' });
      gsap.from('.exp-chapter-card', { y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useLayerEnter('experience', runEnterAnimation);

  return (
    <section id="experience" className="layer experience-section" ref={sectionRef}>
      <div className="layer-scroll">
        <div className="layer-inner">
          <h2 className="section-title sharp-heading premium-heading sparkle-heading gold-dust-hover">
            Where I've Left My Mark
          </h2>

          <div className="experience-timeline">
            <div className="timeline-spine" ref={lineRef} />

            {experiences.map((exp) => (
              <article key={exp.chapter} className="exp-chapter-card premium-card shimmer-card gold-dust-hover">
                <div className="chapter-marker">
                  <span className="chapter-num">{exp.chapter}</span>
                  <span className="chapter-dot" />
                </div>

                <div className="chapter-body">
                  <div className="exp-detail-header">
                    <span className="exp-period">{exp.period}</span>
                    {exp.industry && <span className="exp-industry">{exp.industry}</span>}
                  </div>
                  <h3 className="exp-role gold-heading">{exp.role}</h3>
                  <h4 className="exp-company gradient-text">{exp.company}</h4>
                  <p className="exp-story">{exp.story}</p>

                  <ul className="exp-contributions">
                    {exp.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <blockquote className="exp-highlight">
                    <span className="highlight-mark">"</span>
                    {exp.highlight}
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
