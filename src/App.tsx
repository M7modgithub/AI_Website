import { useMemo, useState } from 'react';
import { About } from './components/About';
import { Brands } from './components/Brands';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectDialog } from './components/ProjectDialog';
import { Testimonial } from './components/Testimonial';
import { Work } from './components/Work';
import { projects } from './data/portfolio';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const activeProject = useMemo(
    () => projects.find((project) => project.slug === activeSlug) ?? null,
    [activeSlug],
  );

  useRevealOnScroll();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <CustomCursor />
      <Navbar />

      <div className="site">
        <main id="main" tabIndex={-1}>
          <Hero />
          <Brands />
          <Work onOpenProject={setActiveSlug} />
          <About />
          <Testimonial />
          <Contact />
        </main>
        <Footer />
      </div>

      <ProjectDialog
        project={activeProject}
        onClose={() => setActiveSlug(null)}
        onNavigate={setActiveSlug}
      />
    </>
  );
}
