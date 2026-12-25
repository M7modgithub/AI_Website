import { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { services, stats, tools } from '../data/portfolio';
import { vars } from '../lib/vars';
import { Sparkle } from './Sparkle';

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now() + 160;
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - start) / 1400, 0), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(value * eased));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.55 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} aria-hidden="true">
      {display}
      <span className="stat__suffix">{suffix}</span>
    </span>
  );
}

export function About() {
  const [openId, setOpenId] = useState<string | null>(services[0].id);

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="about__grid">
        <div className="about__visual" data-reveal="left">
          <figure className="about__photo">
            <img
              src="/images/about-studio.webp"
              alt="A studio desk at night with a sketchbook, laptop and orange lamp overlooking Lisbon rooftops"
              width={895}
              height={1120}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="about__caption">The studio, Alfama — after hours.</figcaption>
          </figure>
          <div className="about__sticker" aria-hidden="true">
            <Sparkle />
            <span>
              Lisbon, PT
              <br />
              Working worldwide
            </span>
          </div>
        </div>

        <div className="about__content">
          <div data-reveal>
            <p className="kicker">
              <span className="kicker__num">02</span> About me
            </p>
            <h2 className="h2 about__title" id="about-title">
              A designer’s eye.
              <br />
              A developer’s <em>hands.</em>
            </h2>
          </div>

          <div className="about__copy" data-reveal style={vars({ '--reveal-delay': '100ms' })}>
            <p>
              I’m Adrian, an independent product designer and creative developer based in Lisbon. For the
              past decade I’ve helped startups and established teams turn fuzzy ideas into products people
              love to use.
            </p>
            <p>
              My work sits somewhere between design and engineering, which means I can move from whiteboard
              to polished interface to production code without the handoff tax.{' '}
              <strong>Strategy, pixels, prototypes</strong> — I care about all of it.
            </p>
          </div>

          <div className="stats" data-reveal style={vars({ '--reveal-delay': '160ms' })}>
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <div className="stat__value" aria-label={`${stat.value}${stat.suffix}`}>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <span className="stat__label">{stat.label}</span>
                <span className="stat__detail">{stat.detail}</span>
              </div>
            ))}
          </div>

          <div className="services" id="services" data-reveal>
            <div className="services__head">
              <h3 className="services__title">What I bring to the table</h3>
              <span className="services__hint">Four ways I can help</span>
            </div>

            <div className="services__list">
              {services.map((service) => {
                const isOpen = openId === service.id;
                return (
                  <div className={`service${isOpen ? ' is-open' : ''}`} key={service.id}>
                    <h4 className="service__heading">
                      <button
                        type="button"
                        className="service__trigger"
                        aria-expanded={isOpen}
                        aria-controls={`service-${service.id}`}
                        onClick={() => setOpenId(isOpen ? null : service.id)}
                      >
                        <span className="service__num">{service.index}</span>
                        <span className="service__name">{service.name}</span>
                        <span className="service__icon" aria-hidden="true">
                          <Plus size={17} strokeWidth={2} />
                        </span>
                      </button>
                    </h4>
                    <div className="service__panel" id={`service-${service.id}`} aria-hidden={!isOpen}>
                      <div className="service__panel-inner">
                        <p className="service__body">{service.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="toolkit">
              <span className="toolkit__label">Daily toolkit</span>
              {tools.map((tool) => (
                <span className="toolkit__item" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
