import { useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { Send, Mail, Phone, ExternalLink, Copy, Check } from 'lucide-react';
import { useLayerEnter } from '../context/useLayer';
import { SOCIAL_LINKS } from '../data/portfolioData';
import './Contact.css';

const Contact = () => {
  const formRef = useRef(null);
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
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

  useLayerEnter('contact', runEnterAnimation);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.emailRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    const data = new FormData(formRef.current);
    const name = data.get('user_name');
    const email = data.get('user_email');
    const message = data.get('message');
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${SOCIAL_LINKS.emailRaw}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="layer contact-section" ref={sectionRef}>
      <div className="layer-scroll layer-scroll-centered">
        <div className="section-container">
          <div className="section-header contact-reveal">
            <span className="section-eyebrow">Direct Connection</span>
            <br />
            <h2 className="section-title sharp-heading premium-heading">
              Let&apos;s Build Something Remarkable
            </h2>
          </div>

          <div className="contact-layout">
            <div className="contact-info">
              <h3 className="gold-heading contact-reveal">Ready to scale your pipeline?</h3>
              <p className="contact-desc contact-reveal">
                Whether you are building a B2B SaaS demand engine from scratch, scaling paid &amp; outbound channels, or curating invite-only executive rooms, let&apos;s talk.
              </p>

              <div className="social-links contact-reveal">
                <a
                  href={SOCIAL_LINKS.email}
                  className="social-link premium-card shimmer-card gold-dust-hover"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Mail size={20} className="social-icon" />
                  <span className="social-title">Email</span>
                  <small>{SOCIAL_LINKS.emailRaw}</small>
                </a>

                <a
                  href={SOCIAL_LINKS.phoneHref}
                  className="social-link premium-card shimmer-card gold-dust-hover"
                >
                  <Phone size={20} className="social-icon" />
                  <span className="social-title">Phone</span>
                  <small>{SOCIAL_LINKS.phone}</small>
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  className="social-link premium-card shimmer-card gold-dust-hover"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={20} className="social-icon" />
                  <span className="social-title">LinkedIn</span>
                  <small>{SOCIAL_LINKS.linkedinHandle}</small>
                </a>

                <a
                  href={SOCIAL_LINKS.behance}
                  className="social-link premium-card shimmer-card gold-dust-hover"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={20} className="social-icon" />
                  <span className="social-title">Behance</span>
                  <small>behance.net/shanmugapriyag</small>
                </a>
              </div>

              <div className="copy-row contact-reveal">
                <button type="button" onClick={copyEmail} className="copy-email-btn">
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Email Copied!' : `Copy ${SOCIAL_LINKS.emailRaw}`}</span>
                </button>
              </div>
            </div>

            <div className="contact-form-wrapper premium-card contact-reveal">
              <h4 className="form-heading">Send a Direct Note</h4>
              <form ref={formRef} onSubmit={sendEmail} className="contact-form">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name
                  </label>
                  <input id="contact-name" type="text" name="user_name" placeholder="e.g. Ananya Rao" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Your Email
                  </label>
                  <input id="contact-email" type="email" name="user_email" placeholder="you@company.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    placeholder="Tell me about your growth goals, markets, or upcoming events..."
                    required
                  />
                </div>
                <button type="submit" className="submit-btn magnetic shine-btn gold-dust-hover">
                  <span>Write to Shanmuga</span>
                  <Send size={17} />
                </button>
                {submitted && (
                  <p className="form-feedback">
                    Opening your mail client with your message prefilled. You can also reach me directly at{' '}
                    <strong>{SOCIAL_LINKS.emailRaw}</strong>.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
