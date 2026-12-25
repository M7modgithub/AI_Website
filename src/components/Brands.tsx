import { brands } from '../data/portfolio';
import { Sparkle } from './Sparkle';

type Brand = (typeof brands)[number];

function BrandMark({ mark }: { mark: Brand['mark'] }) {
  switch (mark) {
    case 'sun':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" fill="currentColor" />
          <path
            d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.8 20.5 12 12 21.2 3.5 12 12 2.8Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 7.4 16.2 12 12 16.6 7.8 12 12 7.4Z" fill="currentColor" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3.8 21.2 20H2.8L12 3.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 10.4 16 17H8l4-6.6Z" fill="currentColor" />
        </svg>
      );
    case 'spark':
      return <Sparkle />;
    case 'wave':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M2.5 9c3.2-3.3 6.3-3.3 9.5 0s6.3 3.3 9.5 0M2.5 15c3.2-3.3 6.3-3.3 9.5 0s6.3 3.3 9.5 0"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.2" y="3.2" width="7" height="7" rx="1.4" stroke="currentColor" strokeWidth="1.7" />
          <rect x="13.8" y="3.2" width="7" height="7" rx="1.4" fill="currentColor" />
          <rect x="3.2" y="13.8" width="7" height="7" rx="1.4" fill="currentColor" />
          <rect x="13.8" y="13.8" width="7" height="7" rx="1.4" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}

function BrandItems() {
  return (
    <>
      {brands.map((brand) => (
        <span className={`brand brand--${brand.style}`} key={brand.name}>
          <span className="brand__mark">
            <BrandMark mark={brand.mark} />
          </span>
          {brand.name}
        </span>
      ))}
    </>
  );
}

export function Brands() {
  return (
    <section className="brand-band" aria-label="Selected clients and collaborators">
      <p className="brand-band__label">Trusted by teams at</p>
      <div className="brand-marquee">
        <div className="brand-track">
          <BrandItems />
        </div>
        <div className="brand-track" aria-hidden="true">
          <BrandItems />
        </div>
      </div>
    </section>
  );
}
