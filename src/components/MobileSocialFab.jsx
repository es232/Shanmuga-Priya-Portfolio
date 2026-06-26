import React from 'react';
import { Mail, Link } from 'lucide-react';
import { SOCIAL_LINKS } from '../context/ScrollContext';
import './MobileSocialFab.css';

const MobileSocialFab = () => (
  <div className="mobile-social-fab">
    <a href={SOCIAL_LINKS.email} className="fab-link magnetic" target="_blank" rel="noreferrer" aria-label="Email">
      <Mail size={18} />
    </a>
    <a href={SOCIAL_LINKS.linkedin} className="fab-link magnetic" target="_blank" rel="noreferrer" aria-label="LinkedIn">
      <Link size={18} />
    </a>
    <a href={SOCIAL_LINKS.behance} className="fab-link magnetic behance-fab" target="_blank" rel="noreferrer" aria-label="Behance">
      Be
    </a>
  </div>
);

export default MobileSocialFab;
