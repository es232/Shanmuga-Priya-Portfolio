import { useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ChevronDown, MapPin } from 'lucide-react';
import { useLayerEnter } from '../context/useLayer';
import { EXPERIENCES_DATA, FREELANCE_EXPERIENCES_DATA } from '../data/portfolioData';
import './Experience.css';

const ALL_CHAPTER_IDS = [
  ...EXPERIENCES_DATA.map((e) => e.chapter),
  ...FREELANCE_EXPERIENCES_DATA.map((e) => e.chapter),
];

const Experience = () => {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const [openChapters, setOpenChapters] = useState(() => new Set(ALL_CHAPTER_IDS));

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 0.9, ease: 'power2.out', transformOrigin: 'top center' }
      );
      gsap.fromTo(
        '.exp-chapter-card',
        { y: 28, opacity: 0 },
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

  useLayerEnter('experience', runEnterAnimation);

  const toggleChapter = (chapter) => {
    setOpenChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapter)) {
        next.delete(chapter);
      } else {
        next.add(chapter);
      }
      return next;
    });
  };

  const allExpanded = openChapters.size === ALL_CHAPTER_IDS.length;

  const toggleAll = () => {
    setOpenChapters(allExpanded ? new Set() : new Set(ALL_CHAPTER_IDS));
  };

  const renderChapterCard = (exp, isFreelance = false) => {
    const isOpen = openChapters.has(exp.chapter);
    return (
      <article
        key={exp.chapter}
        className={`exp-chapter-card premium-card shimmer-card gold-dust-hover ${isFreelance ? 'freelance-card' : ''}`}
      >
        <div className="chapter-marker">
          <span className="chapter-dot" aria-hidden="true" />
          <span className="chapter-num">
            {isFreelance ? `MANDATE ${exp.chapter.replace('F', '0')}` : `CH ${exp.chapter}`}
          </span>
        </div>

        <div className="chapter-body">
          <div className="exp-detail-header">
            <span className="exp-period">{exp.period}</span>
            <span className="exp-location">
              <MapPin size={12} />
              {exp.location}
            </span>
            <span className="exp-industry">{exp.industry}</span>
          </div>

          <h3 className="exp-role">{exp.role}</h3>
          <h4 className="exp-company gold-heading">{exp.company}</h4>

          <p className="exp-story">{exp.story}</p>

          <div className="exp-metrics-strip">
            {exp.metrics.map((metric) => (
              <span key={metric} className="exp-metric-chip">
                {metric}
              </span>
            ))}
          </div>

          <button
            type="button"
            className="exp-toggle-btn"
            onClick={() => toggleChapter(exp.chapter)}
            aria-expanded={isOpen}
          >
            <span>{isOpen ? 'Hide Execution Breakdown' : 'Show Execution Breakdown'}</span>
            <ChevronDown className={`exp-toggle-icon ${isOpen ? 'open' : ''}`} size={16} />
          </button>

          {isOpen && (
            <ul className="exp-contributions">
              {exp.contributions.map((item) => (
                <li key={item.tag}>
                  <strong className="contrib-tag">{item.tag}:</strong> {item.text}
                </li>
              ))}
            </ul>
          )}

          <blockquote className="exp-highlight">
            <span className="highlight-mark" aria-hidden="true">
              &ldquo;
            </span>
            {exp.highlight}
          </blockquote>
        </div>
      </article>
    );
  };

  return (
    <section id="experience" className="layer experience-section" ref={sectionRef}>
      <div className="layer-scroll">
        <div className="layer-inner">
          <div className="exp-top-bar">
            <div className="section-header exp-header">
              <span className="section-eyebrow">Career Narrative</span>
              <br />
              <h2 className="section-title sharp-heading premium-heading">Where I&apos;ve Left My Mark</h2>
              <p className="section-lead">
                Full-time demand generation leadership alongside independent growth mandates — every chapter built around measurable pipeline, brand momentum, and revenue.
              </p>
            </div>

            <button type="button" onClick={toggleAll} className="exp-expand-all gold-dust-hover">
              {allExpanded ? 'Hide All Breakdowns' : 'Show All Breakdowns'}
            </button>
          </div>

          <div className="experience-columns">
            <div className="experience-col">
              <div className="exp-col-header">
                <span className="exp-col-kicker">Full-Time Chapters</span>
                <h3 className="exp-col-title">Core Career Timeline</h3>
              </div>

              <div className="experience-timeline">
                <div className="timeline-spine" ref={lineRef} />
                {EXPERIENCES_DATA.map((exp) => renderChapterCard(exp, false))}
              </div>
            </div>

            <aside className="experience-col freelance-col" aria-label="Independent Growth Mandates">
              <div className="exp-col-header">
                <span className="exp-col-kicker">Freelance Consulting</span>
                <h3 className="exp-col-title">Independent Growth Mandates</h3>
              </div>

              <div className="experience-timeline freelance-timeline">
                <div className="timeline-spine freelance-spine" />
                {FREELANCE_EXPERIENCES_DATA.map((exp) => renderChapterCard(exp, true))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
