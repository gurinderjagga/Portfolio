import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';

type FormStatus = 'idle' | 'submitting' | 'sent' | 'error';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name, email, and message.');
      return;
    }

    if (PROFILE.formspreeEndpoint) {
      setStatus('submitting');
      setFeedback('');
      try {
        const response = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!response.ok) throw new Error('Request failed');
        setStatus('sent');
        setFeedback("Message sent. I'll get back to you soon.");
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus('error');
        setFeedback(`Something went wrong. You can email me directly at ${PROFILE.email}.`);
      }
      return;
    }

    const subject = encodeURIComponent(`Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    setFeedback(`Opening your email client to reach ${PROFILE.email}.`);
  };

  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div className="contact-grid">
          <Reveal>
            <span className="section-kicker">Contact</span>
            <h2 className="section-title">Get in touch</h2>
            <p className="section-subtitle">
              If you&apos;d like to talk about a role, a project, or anything in my repos, feel free
              to reach out by email or use the form.
            </p>

            <div className="contact-list">
              <div className="contact-row">
                <div className="contact-row-left">
                  <Mail size={16} className="contact-row-icon" />
                  <div>
                    <span className="contact-row-label">Email</span>
                    <a href={`mailto:${PROFILE.email}`} className="contact-row-value">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  aria-label="Copy email address"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-row">
                <div className="contact-row-left">
                  <MapPin size={16} className="contact-row-icon" />
                  <div>
                    <span className="contact-row-label">Location</span>
                    <span className="contact-row-value">{PROFILE.location}</span>
                  </div>
                </div>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="copy-btn"
                >
                  LinkedIn
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Write a message..."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
              </div>

              {feedback && (
                <p
                  className={`form-feedback ${
                    status === 'error' ? 'form-feedback-error' : 'form-feedback-success'
                  }`}
                  role="status"
                >
                  {feedback}
                </p>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status === 'submitting'}
                >
                  <Send size={15} />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
