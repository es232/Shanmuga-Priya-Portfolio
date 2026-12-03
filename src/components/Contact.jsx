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
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const form = formRef.current;
    const formData = new FormData(form);
    setStatus('submitting');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`);
      }

      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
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
              <form
                ref={formRef}
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="contact-form"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="honeypot-field">
                  <label>
                    Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
                  </label>
                </p>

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
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="submit-btn magnetic shine-btn gold-dust-hover"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Write to Shanmuga'}</span>
                  <Send size={17} />
                </button>
                {status === 'success' && (
                  <p className="form-feedback" role="status">
                    Thank you! Your note has been delivered to Shanmuga Priya.
                  </p>
                )}
                {status === 'error' && (
                  <p className="form-feedback form-feedback-error" role="alert">
                    Direct form delivery works once deployed on Netlify. You can also email{' '}
                    <a href={SOCIAL_LINKS.email}>{SOCIAL_LINKS.emailRaw}</a> directly.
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
