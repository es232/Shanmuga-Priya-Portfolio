import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Mail } from 'lucide-react';
import { useLayer } from '../context/useLayer';
import { NAV_LINKS, SOCIAL_LINKS } from '../data/portfolioData';
import './Navigation.css';

const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.21 16.16 8.21C14.37 8.21 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
  </svg>
);

const Navigation = () => {
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const linkRefs = useRef([]);
  const { activeSection, goToSection } = useLayer();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', delay: 0.1 }
    );
  }, []);

  useEffect(() => {
    const activeIndex = NAV_LINKS.findIndex((link) => link.id === activeSection);
    const activeEl = linkRefs.current[activeIndex];
    if (!indicatorRef.current) return;

    if (activeIndex !== -1 && activeEl) {
      gsap.to(indicatorRef.current, {
        width: activeEl.offsetWidth,
        x: activeEl.offsetLeft,
        opacity: 1,
        duration: 0.45,
        ease: 'power3.out',
      });
    } else {
      gsap.to(indicatorRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  }, [activeSection]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    goToSection(id);
  };

  return (
    <nav ref={navRef} className="navbar">
      <div className="nav-container">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="logo-lockup gold-dust-hover"
          aria-label="Shanmuga Priya G Home"
        >
          <span className="logo gradient-text">SP.</span>
          <span className="logo-name">Shanmuga Priya</span>
        </a>

        <div className="nav-links-wrapper">
          <ul className="nav-links">
            <span className="nav-indicator" ref={indicatorRef} />
            {NAV_LINKS.map((link, i) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  ref={(el) => {
                    linkRefs.current[i] = el;
                  }}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`nav-link magnetic gold-dust-hover ${activeSection === link.id ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-actions">
          <div className="nav-social">
            <a
              href={SOCIAL_LINKS.email}
              className="nav-social-link magnetic gold-dust-hover"
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
            >
              <Mail size={15} />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              className="nav-social-link magnetic gold-dust-hover"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href={SOCIAL_LINKS.behance}
              className="nav-social-link magnetic behance-icon gold-dust-hover"
              target="_blank"
              rel="noreferrer"
              aria-label="Behance"
            >
              Be
            </a>
          </div>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="nav-btn magnetic shine-btn gold-dust-hover"
          >
            Let&apos;s Talk
          </a>
          <button
            className={`mobile-toggle ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <ul>
          <li>
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              className={activeSection === 'home' ? 'active' : ''}
            >
              Home
            </a>
          </li>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={activeSection === link.id ? 'active' : ''}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-social">
          <a href={SOCIAL_LINKS.email} target="_blank" rel="noreferrer">
            Email
          </a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={SOCIAL_LINKS.behance} target="_blank" rel="noreferrer">
            Behance
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
