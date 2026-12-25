import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { vars } from '../lib/vars';

type ProjectDialogProps = {
  project: Project | null;
  onClose: () => void;
  onNavigate: (slug: string) => void;
};

export function ProjectDialog({ project, onClose, onNavigate }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add('dialog-active');
      document.body.classList.add('no-scroll');
      dialog.scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
      document.documentElement.classList.remove('dialog-active');
      document.body.classList.remove('no-scroll');
    }
  }, [project]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove('dialog-active');
      document.body.classList.remove('no-scroll');
    },
    [],
  );

  const nextProject = project
    ? projects[(projects.findIndex((item) => item.slug === project.slug) + 1) % projects.length]
    : null;

  return (
    <dialog
      ref={dialogRef}
      className="case-dialog"
      aria-labelledby="case-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && nextProject && (
        <div className="case-dialog__panel" style={vars({ '--case-tint': project.tint })}>
          <button
            type="button"
            className="case-dialog__close"
            aria-label="Close case study"
            onClick={onClose}
          >
            <X size={20} strokeWidth={2.2} />
          </button>

          <header className="case-dialog__hero">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={1536}
              height={1024}
              decoding="async"
            />
            <div className="case-dialog__hero-copy">
              <p className="case-dialog__eyebrow">
                {project.index} / {project.category} — {project.year}
              </p>
              <h2 className="case-dialog__title" id="case-title">
                {project.title}
                <span>.</span>
              </h2>
              <p className="case-dialog__tagline">{project.tagline}</p>
            </div>
          </header>

          <div className="case-dialog__content">
            <dl className="case-dialog__meta">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>{project.timeline}</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{project.team}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            </dl>

            <div className="case-dialog__story">
              <section className="case-dialog__section">
                <h3>Overview</h3>
                <p>{project.overview}</p>
              </section>
              <section className="case-dialog__section">
                <h3>The challenge</h3>
                <p>{project.challenge}</p>
              </section>
              <section className="case-dialog__section">
                <h3>The approach</h3>
                <p>{project.approach}</p>
              </section>
              <section className="case-dialog__section">
                <h3>The outcome</h3>
                <p>{project.outcome}</p>
              </section>
            </div>

            <div className="case-dialog__outcomes">
              {project.metrics.map((metric) => (
                <div className="case-dialog__outcome" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>

            <ul className="case-dialog__services" aria-label="Services delivered">
              {project.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>

            <footer className="case-dialog__footer">
              <button type="button" className="btn btn--ghost-dark" onClick={onClose}>
                <ArrowLeft size={16} strokeWidth={2.1} /> All work
              </button>
              <button
                type="button"
                className="btn btn--light"
                onClick={() => onNavigate(nextProject.slug)}
              >
                Next project <span className="case-dialog__next-name">{nextProject.title}</span>
                <ArrowRight className="icon-right" size={16} strokeWidth={2.2} />
              </button>
            </footer>
          </div>
        </div>
      )}
    </dialog>
  );
}
