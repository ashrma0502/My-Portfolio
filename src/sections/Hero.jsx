import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Download, FileText, ChevronDown, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { HERO_HIGHLIGHTS, PROFILE, ROLES } from '../lib/constants';

const HeroScene = lazy(() =>
  import('../components/HeroScene').then((mod) => ({ default: mod.HeroScene }))
);

export const Hero = ({ onOpenResume }) => {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 flex flex-col items-center justify-center overflow-hidden"
    >
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 50% 42%, rgba(139, 92, 246, 0.18), rgba(6, 182, 212, 0.08) 48%, transparent 78%)',
            }}
          />
        }
      >
        <HeroScene />
      </Suspense>

      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs sm:text-sm text-white/85 mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" aria-hidden="true" />
          {PROFILE.availability}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-4 tracking-tight text-white"
        >
          <span className="text-gradient">{PROFILE.name}</span>
        </motion.h1>

        <div
          className="h-10 sm:h-12 mb-5 flex items-center justify-center text-xl sm:text-2xl md:text-3xl font-medium text-accent-cyanLight"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={currentRole}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              {ROLES[currentRole]}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed mb-8"
        >
          {PROFILE.tagline}
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          <a
            href="#projects"
            data-interactive="true"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary hover:bg-primary-light text-white font-semibold transition-all hover:scale-[1.03] shadow-[0_0_24px_rgba(139,92,246,0.35)]"
          >
            View Projects
            <ArrowRight size={17} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            data-interactive="true"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/15 text-white font-medium transition-all hover:scale-[1.03]"
          >
            <FileText size={17} aria-hidden="true" />
            Preview Resume
          </button>

          <a
            href={PROFILE.resumePath}
            download
            data-interactive="true"
            aria-label="Download Ayush Sharma resume PDF"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/15 hover:bg-white/10 text-white/85 hover:text-white font-medium transition-colors"
          >
            <Download size={16} aria-hidden="true" />
            PDF
          </a>
        </motion.div>

        <motion.div
          className="flex items-center gap-4 mb-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            data-interactive="true"
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-white/75 hover:text-white hover:border-white/30 transition-colors"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            data-interactive="true"
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-white/75 hover:text-white hover:border-white/30 transition-colors"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email to Ayush Sharma"
            data-interactive="true"
            className="w-11 h-11 rounded-full glass flex items-center justify-center text-white/75 hover:text-white hover:border-white/30 transition-colors"
          >
            <Mail size={20} aria-hidden="true" />
          </a>
        </motion.div>

        {HERO_HIGHLIGHTS.length > 0 && (
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 sm:gap-4 w-full max-w-4xl"
          >
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.id || item.label}
                className="glass rounded-2xl px-5 py-3.5 text-center flex flex-col justify-center min-w-[148px] flex-1 basis-[calc(50%-0.375rem)] sm:flex-initial sm:basis-auto sm:min-w-[172px]"
              >
                <dt className="text-[11px] sm:text-xs text-white/65 mt-0.5 order-2">
                  {item.label}
                </dt>
                <dd className="text-xl sm:text-2xl font-bold text-white order-1">
                  {item.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        )}
      </div>

      <motion.div
        className="mt-10 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
      >
        <a
          href="#about"
          aria-label="Scroll to About section"
          data-interactive="true"
          className="inline-flex p-2 text-primary hover:text-primary-light transition-colors"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={28} aria-hidden="true" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
};
