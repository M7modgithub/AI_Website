import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { vars } from '../lib/vars';

type WorkProps = {
  onOpenProject: (slug: string) => void;
};

function ProjectCard({
  project,
  onOpen,
  delay,
}: {
  project: Project;
  onOpen: (slug: string) => void;
  delay: number;
}) {
  return (
    <article
      className={`project project--${project.slug}${project.featured ? ' project--featured' : ''}`}
      data-reveal
      style={vars({ '--project-tint': project.tint, '--reveal-delay': `${delay}ms` })}
    >
      <a
        className="project__link"
        href={`#${project.slug}`}
        data-cursor="View"
        aria-label={`${project.title} case study — ${project.tagline}`}
        onClick={(event) => {
          event.preventDefault();
          onOpen(project.slug);
        }}
      >
        <div className="project__media">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
          />
          <span className="project__chip">
            {project.featured ? 'Featured case study' : project.category}
          </span>
          <span className="project__arrow" aria-hidden="true">
            <ArrowUpRight size={21} strokeWidth={2} />
          </span>
          <span className="project__open" aria-hidden="true">
            Open case study <ArrowUpRight size={15} strokeWidth={2.2} />
          </span>
        </div>

        <div className="project__body">
          <div className="project__top">
            <span>
              <span className="project__index">{project.index}</span> / {project.category}
            </span>
            <span>{project.year}</span>
          </div>

          <h3 className="project__title">
            {project.title}
            <span className="project__title-dot">.</span>
          </h3>
          <p className="project__tagline">{project.tagline}</p>
          <p className="project__summary">{project.summary}</p>

          <ul className="project__tags" aria-label="Services">
            {project.services.slice(0, 3).map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>

          <div className="project__metrics">
            {project.metrics.slice(0, 2).map((metric) => (
              <div className="project__metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>

          <span className="project__cta">
            View case study <ArrowUpRight size={16} strokeWidth={2.2} />
          </span>
        </div>
      </a>
    </article>
  );
}

export function Work({ onOpenProject }: WorkProps) {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="section-head">
        <div data-reveal>
          <p className="kicker">
            <span className="kicker__num">01</span> Selected work
          </p>
          <h2 className="h2 section-head__title" id="work-title">
            Work that <em>works.</em>
          </h2>
        </div>
        <div className="section-head__aside" data-reveal style={vars({ '--reveal-delay': '120ms' })}>
          <p>
            Three recent partnerships where strategy, design and code came together to move the needle — not
            just the moodboard.
          </p>
          <span className="section-head__note">2025 — 2026 · Selected case studies</span>
        </div>
      </div>

      <div className="work__grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onOpen={onOpenProject}
            delay={index === 0 ? 0 : index * 110}
          />
        ))}
      </div>

      <p className="work__foot" data-reveal>
        More case studies available on request — <a href="#contact">tell me what you’re building</a>.
      </p>
    </section>
  );
}
