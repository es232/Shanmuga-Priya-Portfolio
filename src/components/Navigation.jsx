import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Mail, Link } from 'lucide-react';
import { useLayer, NAV_LINKS, SOCIAL_LINKS } from '../context/ScrollContext';
import './Navigation.css';

const Navigation = () => {
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const linkRefs = useRef([]);
  const { activeSection, goToSection } = useLayer();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 });
  }, []);

  useEffect(() => {
    const activeIndex = NAV_LINKS.findIndex((link) => link.id === activeSection);
    const activeEl = linkRefs.current[activeIndex];
    if (activeEl && indicatorRef.current) {
      gsap.to(indicatorRef.current, {
        width: activeEl.offsetWidth,
        x: activeEl.offsetLeft,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out',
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
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="logo gradient-text sparkle-heading gold-dust-hover">SP.</a>

        <div className="nav-links-wrapper">
          <ul className="nav-links">
            <span className="nav-indicator" ref={indicatorRef} />
            {NAV_LINKS.map((link, i) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  ref={(el) => { linkRefs.current[i] = el; }}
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
            <a href={SOCIAL_LINKS.email} className="nav-social-link magnetic gold-dust-hover" target="_blank" rel="noreferrer" aria-label="Email"><Mail size={16} /></a>
            <a href={SOCIAL_LINKS.linkedin} className="nav-social-link magnetic gold-dust-hover" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Link size={16} /></a>
            <a href={SOCIAL_LINKS.behance} className="nav-social-link magnetic behance-icon gold-dust-hover" target="_blank" rel="noreferrer" aria-label="Behance">Be</a>
          </div>
          <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="nav-btn magnetic shine-btn gold-dust-hover">Let's Talk</a>
          <button className={`mobile-toggle ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={(e) => handleNavClick(e, link.id)} className={activeSection === link.id ? 'active' : ''}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="mobile-social">
          <a href={SOCIAL_LINKS.email} target="_blank" rel="noreferrer">Email</a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={SOCIAL_LINKS.behance} target="_blank" rel="noreferrer">Behance</a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
