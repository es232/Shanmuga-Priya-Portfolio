import { useState, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, Mail, ExternalLink } from 'lucide-react';
import { useLayerEnter, SOCIAL_LINKS } from '../context/ScrollContext';
import './Contact.css';

const Contact = () => {
  const formRef = useRef();
  const sectionRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const runEnterAnimation = useCallback(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-form-wrapper', { y: 50, opacity: 0, duration: 0.9, ease: 'power3.out' });
      gsap.from('.contact-info > *', { y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' });
      gsap.from('.social-link', { scale: 0.8, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)' });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useLayerEnter('contact', runEnterAnimation);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
      .then(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        formRef.current.reset();
        setTimeout(() => setIsSuccess(false), 5000);
      }, () => {
        setIsSubmitting(false);
        setError('Failed to send message.');
      });
  };

  return (
    <section id="contact" className="layer contact-section" ref={sectionRef}>
      <div className="layer-center">
        <div className="section-container">
          <h2 className="section-title sharp-heading premium-heading sparkle-heading gold-dust-hover">Let's Build Something Remarkable</h2>

          <div className="contact-layout">
            <div className="contact-info">
              <h3 className="gold-heading">Ready to scale your growth?</h3>
              <p className="contact-desc">Whether you have a question about marketing automation, demand generation, or just want to say hi, my inbox is always open.</p>

              <div className="social-links">
                <a href={SOCIAL_LINKS.email} className="social-link magnetic shimmer-card gold-dust-hover" target="_blank" rel="noreferrer">
                  <Mail size={22} />
                  <span>Email</span>
                  <small>shanmugapriyaguruu@gmail.com</small>
                </a>
                <a href={SOCIAL_LINKS.linkedin} className="social-link magnetic shimmer-card gold-dust-hover" target="_blank" rel="noreferrer">
                  <ExternalLink size={22} />
                  <span>LinkedIn</span>
                  <small>Connect with me</small>
                </a>
                <a href={SOCIAL_LINKS.behance} className="social-link magnetic shimmer-card gold-dust-hover" target="_blank" rel="noreferrer">
                  <ExternalLink size={22} />
                  <span>Behance</span>
                  <small>View my work</small>
                </a>
              </div>

              <div className="direct-contact">
                <p>+91-9677314608</p>
              </div>
            </div>

            <div className="contact-form-wrapper premium-card">
              {isSuccess ? (
                <div className="success-message">
                  <CheckCircle size={48} color="#8B6B23" />
                  <h3 className="gold-heading">Message Sent!</h3>
                  <p>Thanks for reaching out. I'll get back to you soon.</p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={sendEmail} className="contact-form">
                  <div className="form-group"><input type="text" name="user_name" placeholder="Your Name" required /></div>
                  <div className="form-group"><input type="email" name="user_email" placeholder="Your Email" required /></div>
                  <div className="form-group"><textarea name="message" rows="5" placeholder="Your Message" required></textarea></div>
                  {error && <p className="error-message">{error}</p>}
                  <button type="submit" className="submit-btn magnetic shine-btn gold-dust-hover" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : <>Send Message <Send size={18} /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
