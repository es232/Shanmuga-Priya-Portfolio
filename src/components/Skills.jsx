import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';
import { useLayerEnter } from '../context/ScrollContext';
import GoldWaveMotion from './GoldWaveMotion';
import './Skills.css';

const skillsData = [
  {
    category: 'Growth & Strategy',
    description: 'Architecting demand engines that turn awareness into qualified pipeline and measurable revenue.',
    items: ['Digital Marketing Strategy', 'Demand Generation', 'Lead Generation', 'Funnel Management', 'Go-To-Market Strategy', 'Omnichannel Marketing'],
  },
  {
    category: 'CRM & Automation',
    description: 'Building intelligent systems that nurture leads, score intent, and accelerate deal velocity.',
    items: ['CRM Automation', 'Lead Scoring', 'Workflow Automation', 'Pipeline Management', 'Lead Nurturing', 'Customer Lifecycle Management'],
  },
  {
    category: 'Paid & Social',
    description: 'Precision-targeted campaigns across platforms — optimized for ROI, not vanity metrics.',
    items: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Social Media Marketing', 'Budget Optimization', 'ROI Tracking'],
  },
  {
    category: 'SEO & CRO',
    description: 'Organic visibility meets conversion science — every page engineered to perform.',
    items: ['Keyword Research', 'On-Page SEO', 'Landing Page Optimization', 'Website Performance', 'Conversion Rate Optimization'],
  },
  {
    category: 'Email & Deliverability',
    description: 'Inbox-first email strategy backed by technical infrastructure that ensures every message lands.',
    items: ['Email Strategy', 'Lifecycle Campaigns', 'A/B Testing', 'SPF', 'DKIM', 'DMARC', 'Inbox Placement Optimization'],
  },
  {
    category: 'Analytics & AI',
    description: 'Turning raw data into strategic decisions — with AI-powered dashboards that reveal what matters.',
    items: ['GA4 Reporting', 'KPI Tracking', 'AI-Driven Dashboards', 'Multi-Platform Analytics', 'Data-Driven Decision Making'],
  },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const [expandedIndex, setExpandedIndex] = useState(0);

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-category', {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useLayerEnter('skills', runEnterAnimation);

  const toggleCategory = (index) => {
    if (expandedIndex === index) return;
    const prev = sectionRef.current?.querySelector(`.skill-category[data-index="${expandedIndex}"] .skill-tags`);
    const next = sectionRef.current?.querySelector(`.skill-category[data-index="${index}"] .skill-tags`);
    if (prev) gsap.to(prev, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });
    setExpandedIndex(index);
    if (next) gsap.fromTo(next, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.05 });
  };

  return (
    <section id="skills" className="layer skills-section" ref={sectionRef}>
      <div className="layer-scroll">
        <div className="layer-inner">
          <h2 className="section-title sharp-heading premium-heading sparkle-heading gold-dust-hover">My Digital Toolbox</h2>

          <div className="skills-showcase">
            {skillsData.map((skill, index) => (
              <div
                key={skill.category}
                data-index={index}
                className={`skill-category premium-card shimmer-card gold-dust-hover ${expandedIndex === index ? 'expanded' : ''}`}
              >
                <button className="skill-category-header magnetic" onClick={() => toggleCategory(index)} aria-expanded={expandedIndex === index}>
                  <div className="skill-header-text">
                    <h3 className="skill-category-title gold-heading">{skill.category}</h3>
                    <p className="skill-category-desc">{skill.description}</p>
                  </div>
                  <ChevronDown className={`skill-chevron ${expandedIndex === index ? 'rotated' : ''}`} size={20} />
                </button>
                <div className="skill-tags" style={{ height: expandedIndex === index ? 'auto' : 0, opacity: expandedIndex === index ? 1 : 0 }}>
                  <div className="skill-tags-inner">
                    {skill.items.map((item, i) => (
                      <span className="skill-tag" key={item} style={{ animationDelay: `${i * 0.05}s` }}>{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <GoldWaveMotion />
        </div>
      </div>
    </section>
  );
};

export default Skills;
