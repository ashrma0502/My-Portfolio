import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import { ProjectMedia } from './ProjectMedia';
import { PROJECT_TYPES } from '../lib/constants';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const typeLabel = project
    ? PROJECT_TYPES[project.type]?.label ||
      (project.type ? project.type.charAt(0).toUpperCase() + project.type.slice(1) : 'Project')
    : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-background-secondary border border-white/15 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              data-interactive="true"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-background/80 hover:bg-background border border-white/15 text-white flex items-center justify-center transition-colors"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <ProjectMedia project={project} className="h-52 sm:h-60" />

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white/85">
                    {typeLabel}
                  </span>
                  {project.featured && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 border border-primary/40 text-primary-light">
                      Flagship Build
                    </span>
                  )}
                  {project.archive && (
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-white/70">
                      Learning Archive
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-white leading-tight"
                >
                  {project.name}
                </h3>
                {project.tagline && (
                  <p className="mt-2 text-accent-cyanLight text-sm sm:text-base font-medium">
                    {project.tagline}
                  </p>
                )}
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                  Overview
                </h4>
                <p className="text-white/85 leading-relaxed">{project.description}</p>
              </div>

              {Array.isArray(project.techStack) && project.techStack.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    data-interactive="true"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-medium text-white transition-colors"
                  >
                    <GithubIcon size={16} />
                    Source Code
                  </a>
                )}
                {project.links?.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    data-interactive="true"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-light text-sm font-medium text-white transition-colors"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    Live Demo
                  </a>
                )}
                {project.links?.frontend && (
                  <a
                    href={project.links.frontend}
                    target="_blank"
                    rel="noreferrer"
                    data-interactive="true"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-cyan/20 hover:bg-accent-cyan/30 border border-accent-cyan/40 text-sm font-medium text-accent-cyanLight transition-colors"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    Frontend App
                  </a>
                )}
                {project.links?.backend && (
                  <a
                    href={project.links.backend}
                    target="_blank"
                    rel="noreferrer"
                    data-interactive="true"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-pink/15 hover:bg-accent-pink/25 border border-accent-pink/40 text-sm font-medium text-pink-300 transition-colors"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    Backend API
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
