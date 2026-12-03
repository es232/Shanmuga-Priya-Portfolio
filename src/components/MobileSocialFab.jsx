import { Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import './MobileSocialFab.css';

const LinkedInIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.21 16.16 8.21C14.37 8.21 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
  </svg>
);

const MobileSocialFab = () => (
  <div className="mobile-social-fab">
    <a href={SOCIAL_LINKS.email} className="fab-link magnetic" target="_blank" rel="noreferrer" aria-label="Email">
      <Mail size={17} />
    </a>
    <a href={SOCIAL_LINKS.linkedin} className="fab-link magnetic" target="_blank" rel="noreferrer" aria-label="LinkedIn">
      <LinkedInIcon />
    </a>
    <a href={SOCIAL_LINKS.behance} className="fab-link magnetic behance-fab" target="_blank" rel="noreferrer" aria-label="Behance">
      Be
    </a>
  </div>
);

export default MobileSocialFab;
