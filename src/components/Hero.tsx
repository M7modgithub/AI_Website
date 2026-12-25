import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { vars } from '../lib/vars';

export function Hero() {
  const time = useLocalTime(profile.timeZone);

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__ambient" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__eyebrow hero__fade" style={vars({ '--d': '80ms' })}>
            <span className="pill">
              <span className="pill__dot" aria-hidden="true" />
              {profile.availability}
            </span>
            <span className="hero__eyebrow-text">Independent designer + developer</span>
          </div>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__line">
              <span style={vars({ '--d': '140ms' })}>Turning bold</span>
            </span>
            <span className="hero__line">
              <span style={vars({ '--d': '250ms' })}>
                ideas into <em>digital</em>
              </span>
            </span>
            <span className="hero__line">
              <span style={vars({ '--d': '360ms' })}>
                experiences<span className="hero__period">.</span>
              </span>
            </span>
          </h1>

          <p className="hero__lede hero__fade" style={vars({ '--d': '560ms' })}>
            I’m {profile.firstName} — a <strong>product designer &amp; creative developer</strong> crafting
            identities, interfaces and interactive stories for teams who refuse to blend in.
          </p>

          <div className="hero__actions hero__fade" style={vars({ '--d': '660ms' })}>
            <a className="btn btn--light" href="#work">
              Explore my work <ArrowDown className="icon-down" size={17} strokeWidth={2.2} />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Start a project <ArrowUpRight className="icon-diag" size={17} strokeWidth={2.2} />
            </a>
          </div>

          <p className="hero__note hero__fade" style={vars({ '--d': '760ms' })}>
            <span>Design</span>
            <span className="hero__note-sep">×</span>
            <span>Code</span>
            <span className="hero__note-sep">×</span>
            <span>Strategy</span>
          </p>
        </div>

        <div className="hero__visual">
          <div className="hero__glow" aria-hidden="true" />
          <figure className="hero__art">
            <img
              src="/images/hero-sculpture.webp"
              alt="Abstract sculpture of black glass and brushed champagne metal wrapped around a glowing ember core"
              width={1024}
              height={1280}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="hero__art-caption">
              <span>Form study no. 04</span>
              <span>2026</span>
            </figcaption>
          </figure>

          <a href="#contact" className="hero__orbit" aria-label="Open for select projects — start a project">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="orbit-path" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
              </defs>
              <text>
                <textPath href="#orbit-path" startOffset="0">
                  OPEN FOR PROJECTS · DESIGN + CODE ·&nbsp;
                </textPath>
              </text>
            </svg>
            <span className="hero__orbit-center" aria-hidden="true">
              <ArrowUpRight size={20} strokeWidth={2.2} />
            </span>
          </a>

          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <div>
              <span className="hero__status-label">Lisbon, Portugal</span>
              <span className="hero__status-time">
                {time} <em>local time</em>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
