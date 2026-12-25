import { testimonial } from '../data/portfolio';
import { Sparkle } from './Sparkle';

export function Testimonial() {
  return (
    <section className="testimonial" aria-label="Client testimonial">
      <div className="testimonial__inner">
        <aside className="testimonial__aside" data-reveal="left">
          <p className="kicker">
            <span className="kicker__num">03</span> Kind words
          </p>
          <span className="testimonial__mark" aria-hidden="true">
            “
          </span>
        </aside>

        <figure className="testimonial__figure" data-reveal>
          <blockquote className="testimonial__quote">
            <p>
              {testimonial.before}
              <em>{testimonial.highlight}</em>
              {testimonial.after}
            </p>
          </blockquote>
          <figcaption className="testimonial__author">
            <span className="testimonial__avatar" aria-hidden="true">
              {testimonial.initials}
            </span>
            <span className="testimonial__person">
              <span className="testimonial__name">{testimonial.author}</span>
              <span className="testimonial__role">{testimonial.role}</span>
            </span>
            <span className="testimonial__company">
              <Sparkle />
              Lumen
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
