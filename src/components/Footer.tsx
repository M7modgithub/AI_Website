import { ArrowUp } from 'lucide-react';
import { navLinks, profile, socials } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { vars } from '../lib/vars';
import { Logo } from './Logo';
import { SocialIcon } from './SocialIcon';

export function Footer() {
  const time = useLocalTime(profile.timeZone);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand" data-reveal>
          <Logo />
          <p>Independent product designer &amp; creative developer, making thoughtful things for the web.</p>
        </div>

        <nav className="footer__nav" aria-label="Footer" data-reveal style={vars({ '--reveal-delay': '80ms' })}>
          {navLinks.map((link) => (
            <a key={link.id} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <ul
          className="footer__socials"
          aria-label="Social profiles"
          data-reveal
          style={vars({ '--reveal-delay': '160ms' })}
        >
          {socials.map((social) => (
            <li key={social.label}>
              <a
                className="footer__social"
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label} (opens in a new tab)`}
              >
                <SocialIcon name={social.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="footer__wordmark" aria-hidden="true">
        ADRIAN VALE
      </p>

      <div className="footer__bottom">
        <span>
          © {year} {profile.name}. All rights reserved.
        </span>
        <span className="footer__time">
          {profile.location} — {time}
        </span>
        <a href="#home" className="footer__toplink">
          Back to top <ArrowUp size={14} strokeWidth={2.2} />
        </a>
      </div>
    </footer>
  );
}
