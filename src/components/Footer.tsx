import { ArrowUp, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{PROFILE.name}</p>
          <p className="footer-meta">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        <div className="footer-links">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="footer-icon-link"
          >
            <GithubIcon size={17} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            className="footer-icon-link"
          >
            <LinkedinIcon size={17} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            className="footer-icon-link"
          >
            <Mail size={17} />
          </a>
          <a href="#top" aria-label="Back to top" className="footer-icon-link">
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
