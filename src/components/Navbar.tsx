import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { vars } from '../lib/vars';
import { Logo } from './Logo';

const sections = ['home', 'work', 'about', 'services', 'contact'];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const time = useLocalTime(profile.timeZone);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrolled(y > 24);

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }

      let current = 'home';
      const marker = window.innerHeight * 0.42;
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) current = id;
      });
      if (window.innerHeight + y >= doc.scrollHeight - 8) current = 'contact';
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = burgerRef.current;
    document.body.classList.add('no-scroll');
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !menuRef.current) return;
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
      previous?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const handleMobileNav = (href: string) => {
    setMenuOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector(href);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }, 80);
  };

  const handleMobileHome = () => {
    setMenuOpen(false);
    window.setTimeout(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }, 80);
  };

  return (
    <>
      <span className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header className={`nav-wrap${scrolled ? ' is-scrolled' : ''}`}>
        <nav className="nav" aria-label="Primary">
          <Logo />
          <ul className="nav__links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  className={`nav__link${active === link.id ? ' is-active' : ''}`}
                  href={link.href}
                  aria-current={active === link.id ? 'location' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav__actions">
            <span className="nav__time" aria-label={`Local time in Lisbon: ${time}`}>
              {time}
            </span>
            <a className="btn btn--light nav__cta" href="#contact">
              Let’s talk <ArrowUpRight className="icon-diag" size={15} strokeWidth={2.2} />
            </a>
            <button
              ref={burgerRef}
              type="button"
              className="nav__burger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} strokeWidth={2} />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          ref={menuRef}
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="mobile-menu__top">
            <Logo onClick={handleMobileHome} />
            <button
              ref={closeRef}
              type="button"
              className="mobile-menu__close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={22} strokeWidth={2} />
            </button>
          </div>

          <nav className="mobile-menu__nav" aria-label="Mobile">
            {navLinks.map((link, index) => (
              <a
                key={link.id}
                href={link.href}
                className="mobile-menu__link"
                style={vars({ '--i': index })}
                onClick={(event) => {
                  event.preventDefault();
                  handleMobileNav(link.href);
                }}
              >
                <span className="mobile-menu__num">0{index + 1}</span>
                {link.label}
                <ArrowUpRight size={28} strokeWidth={1.5} />
              </a>
            ))}
          </nav>

          <div className="mobile-menu__foot">
            <div>
              <p className="mobile-menu__label">Say hello</p>
              <a className="mobile-menu__email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
            <p className="mobile-menu__meta">
              {profile.location} · {time}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
