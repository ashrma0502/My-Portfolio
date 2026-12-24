import { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { MotionConfig } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';

import { useGithubReadme } from './hooks/useGithubReadme';
import { NAV_LINKS, PROFILE } from './lib/constants';

import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GithubIcon, LinkedinIcon } from './components/Icons';

import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Education } from './sections/Education';
import { Certificates } from './sections/Certificates';
import { Contact } from './sections/Contact';

function App() {
  const { projects, certificates, source, error } = useGithubReadme();
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Cursor />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <ErrorBoundary
        fallback={
          <div className="min-h-screen flex items-center justify-center p-6 text-center bg-background text-white">
            <div>
              <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
              <p className="text-white/70 mb-4">
                Please reload the page or reach out directly at {PROFILE.email}.
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="px-5 py-2.5 rounded-full bg-primary text-white font-medium"
              >
                Send Email
              </a>
            </div>
          </div>
        }
      >
        <main id="main-content" className="relative">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Projects projects={projects} source={source} syncError={error} />
          <Skills />
          <Education />
          <Certificates certificates={certificates} />
          <Contact />
        </main>
      </ErrorBoundary>

      <footer className="relative z-10 border-t border-white/10 bg-background-secondary/40">
        <div className="container mx-auto px-6 max-w-6xl py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-white font-semibold">{PROFILE.name}</p>
            <p className="text-xs text-white/65 mt-1">
              &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite, Tailwind CSS &amp; Three.js.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-white/70"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                data-interactive="true"
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.portfolioRepo}
              target="_blank"
              rel="noreferrer"
              data-interactive="true"
              className="hover:text-white transition-colors"
            >
              Source
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              data-interactive="true"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/75 hover:text-white transition-colors"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              data-interactive="true"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/75 hover:text-white transition-colors"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              data-interactive="true"
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/75 hover:text-white transition-colors"
            >
              <Mail size={16} aria-hidden="true" />
            </a>
            <a
              href="#hero"
              aria-label="Back to top"
              data-interactive="true"
              className="w-9 h-9 rounded-full bg-primary/20 hover:bg-primary/35 border border-primary/40 flex items-center justify-center text-white transition-colors"
            >
              <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </MotionConfig>
  );
}

export default App;
