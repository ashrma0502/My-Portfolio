import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  ChevronDown,
  Search,
  Maximize2,
  Archive,
  RefreshCw,
} from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { ProjectMedia } from '../components/ProjectMedia';
import { ProjectModal } from '../components/ProjectModal';
import { PROJECT_TYPES } from '../lib/constants';

export const Projects = ({ projects = [], source, syncError }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showArchive, setShowArchive] = useState(false);
  const [expandedKey, setExpandedKey] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [projects]
  );

  const archiveCount = useMemo(
    () => projects.filter((p) => p.archive).length,
    [projects]
  );

  const catalogBase = useMemo(() => {
    // When searching or viewing a specific filter, include all matching entries;
    // otherwise hide archived learning builds until the user expands them.
    if (showArchive || searchQuery.trim().length > 0 || activeFilter !== 'All') {
      return projects;
    }
    return projects.filter((p) => !p.archive);
  }, [projects, showArchive, searchQuery, activeFilter]);

  const filterTabs = useMemo(() => {
    const counts = projects.reduce((acc, p) => {
      acc[p.type] = (acc[p.type] || 0) + 1;
      return acc;
    }, {});

    const unique = ['All', ...Object.keys(counts)];
    return unique
      .map((type) => {
        if (type === 'All') {
          return { id: 'All', label: 'All', count: projects.length, order: 0 };
        }
        if (PROJECT_TYPES[type]) {
          return { id: type, ...PROJECT_TYPES[type], count: counts[type] };
        }
        return {
          id: type,
          label: type.charAt(0).toUpperCase() + type.slice(1),
          count: counts[type],
          order: 99,
        };
      })
      .sort((a, b) => a.order - b.order);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogBase.filter((p) => {
      const matchesType = activeFilter === 'All' || p.type === activeFilter;
      if (!matchesType) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.tagline,
        p.description,
        ...(p.techStack || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [catalogBase, activeFilter, searchQuery]);

  const showSpotlight =
    activeFilter === 'All' && searchQuery.trim() === '' && featuredProjects.length > 0;

  // In default view, render non-featured projects in the main catalog below Spotlight.
  const gridProjects = showSpotlight
    ? filteredProjects.filter((p) => !p.featured)
    : filteredProjects;

  return (
    <section id="projects" className="py-24 relative z-10 scroll-mt-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyanLight mb-3">
              Portfolio
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Selected Projects
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Flagship full-stack, data engineering, and applied AI builds first —
              with early coursework tucked neatly into the archive.
            </p>
            {source === 'fallback' && syncError && (
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/65 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <RefreshCw size={12} aria-hidden="true" />
                Showing bundled snapshot (GitHub sync unavailable)
              </p>
            )}
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
            <div
              className="flex flex-wrap justify-center md:justify-start gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    aria-pressed={isActive}
                    data-interactive="true"
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive ? 'text-white' : 'glass text-white/75 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        className="absolute inset-0 rounded-full bg-primary shadow-[0_0_16px_rgba(139,92,246,0.45)]"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {tab.label}
                      <span className="text-xs opacity-75">{tab.count}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-64">
              <Search
                size={15}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stack or project..."
                aria-label="Search projects by name or technology"
                data-interactive="true"
                className="w-full pl-9 pr-4 py-2 rounded-full bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-primary focus:bg-white/10 transition-colors"
              />
            </div>
          </div>

          {/* Flagship Spotlight (2x2) */}
          {showSpotlight && (
            <div className="mb-14">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">
                  Flagship Builds
                </h3>
                <span className="text-xs text-white/60">
                  Click any card for full details
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredProjects.map((project) => {
                  const projectKey = project.repo || project.name;
                  return (
                    <motion.article
                      key={projectKey}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="glass-card rounded-3xl overflow-hidden group flex flex-col border border-white/10 hover:border-primary/45 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        data-interactive="true"
                        aria-label={`Open details for ${project.name}`}
                        className="text-left w-full focus:outline-none"
                      >
                        <ProjectMedia project={project} className="h-44 sm:h-48" />
                      </button>

                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h4 className="text-xl font-bold text-white leading-snug">
                            {project.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            aria-label={`Expand ${project.shortName || project.name}`}
                            data-interactive="true"
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors shrink-0"
                          >
                            <Maximize2 size={14} aria-hidden="true" />
                          </button>
                        </div>

                        <p className="text-sm text-white/75 leading-relaxed mb-5 flex-1">
                          {project.description}
                        </p>

                        {project.techStack?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {project.techStack.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/85"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.techStack.length > 6 && (
                              <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/65">
                                +{project.techStack.length - 6} more
                              </span>
                            )}
                          </div>
                        )}

                        <ProjectLinks project={project} />
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          )}

          {/* Additional & Filtered Projects */}
          {gridProjects.length > 0 && (
            <div>
              {showSpotlight && (
                <h3 className="text-lg font-semibold text-white mb-6">
                  {showArchive ? 'Additional & Archive Projects' : 'More Projects'}
                </h3>
              )}
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {gridProjects.map((project) => {
                    const projectKey = project.repo || project.name;
                    const isExpanded = expandedKey === projectKey;
                    const panelId = `project-panel-${projectKey.replace(/[^a-zA-Z0-9]/g, '-')}`;

                    return (
                      <motion.article
                        key={projectKey}
                        layout
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                        className="glass-card rounded-3xl overflow-hidden group flex flex-col h-full border border-white/10 hover:border-white/25 transition-colors"
                      >
                        <div className="hidden md:block">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            data-interactive="true"
                            aria-label={`Open details for ${project.name}`}
                            className="w-full text-left focus:outline-none"
                          >
                            <ProjectMedia project={project} className="h-36" />
                          </button>
                        </div>

                        {/* Mobile accordion header */}
                        <div className="md:hidden">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                            onClick={() =>
                              setExpandedKey(isExpanded ? null : projectKey)
                            }
                            className="w-full p-5 flex items-center justify-between gap-3 text-left"
                          >
                            <div>
                              <h4 className="text-lg font-bold text-white leading-snug">
                                {project.shortName || project.name}
                              </h4>
                              {project.tagline && (
                                <p className="text-xs text-white/65 mt-1 line-clamp-1">
                                  {project.tagline}
                                </p>
                              )}
                            </div>
                            <ChevronDown
                              size={18}
                              aria-hidden="true"
                              className={`text-white/70 shrink-0 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {/* Desktop always visible body / Mobile expandable */}
                        <div
                          id={panelId}
                          className={`${
                            isExpanded ? 'flex' : 'hidden'
                          } md:flex flex-1 flex-col`}
                        >
                          <div className="px-5 md:pt-5 pb-5 flex-1 flex flex-col">
                            <div className="hidden md:flex items-start justify-between gap-2 mb-2">
                              <h4 className="text-lg font-bold text-white leading-snug">
                                {project.name}
                              </h4>
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                aria-label={`Details for ${project.shortName || project.name}`}
                                data-interactive="true"
                                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                              >
                                <Maximize2 size={13} aria-hidden="true" />
                              </button>
                            </div>

                            <p className="text-sm text-white/70 leading-relaxed mb-4 flex-1">
                              {project.description}
                            </p>

                            {project.techStack?.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mb-5">
                                {project.techStack.slice(0, 5).map((tech) => (
                                  <span
                                    key={tech}
                                    className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/80"
                                  >
                                    {tech}
                                  </span>
                                ))}
                                {project.techStack.length > 5 && (
                                  <span className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/65">
                                    +{project.techStack.length - 5}
                                  </span>
                                )}
                              </div>
                            )}

                            <ProjectLinks project={project} />
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>
          )}

          {filteredProjects.length === 0 && (
            <div className="glass-card rounded-3xl p-10 text-center">
              <p className="text-white/80 mb-4">
                No projects matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('All');
                }}
                data-interactive="true"
                className="px-5 py-2 rounded-full bg-primary hover:bg-primary-light text-sm font-medium text-white transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}

          {showSpotlight && archiveCount > 0 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowArchive((prev) => !prev)}
                data-interactive="true"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass hover:bg-white/15 text-sm font-medium text-white/85 hover:text-white transition-colors"
              >
                <Archive size={15} aria-hidden="true" />
                {showArchive
                  ? 'Hide Learning Archive'
                  : `Show Learning Archive (+${archiveCount} more projects)`}
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

const ProjectLinks = ({ project }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-auto border-t border-white/10 pt-4">
    {project.repo && (
      <a
        href={project.repo}
        target="_blank"
        rel="noreferrer"
        data-interactive="true"
        className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-primary-light transition-colors"
      >
        <GithubIcon size={15} />
        Code
      </a>
    )}
    {project.links?.live && (
      <a
        href={project.links.live}
        target="_blank"
        rel="noreferrer"
        data-interactive="true"
        className="inline-flex items-center gap-1.5 text-sm text-accent-cyanLight hover:text-white transition-colors"
      >
        <ExternalLink size={15} aria-hidden="true" />
        Live Demo
      </a>
    )}
    {project.links?.frontend && (
      <a
        href={project.links.frontend}
        target="_blank"
        rel="noreferrer"
        data-interactive="true"
        className="inline-flex items-center gap-1.5 text-sm text-accent-cyanLight hover:text-white transition-colors"
      >
        <ExternalLink size={15} aria-hidden="true" />
        Frontend
      </a>
    )}
    {project.links?.backend && (
      <a
        href={project.links.backend}
        target="_blank"
        rel="noreferrer"
        data-interactive="true"
        className="inline-flex items-center gap-1.5 text-sm text-pink-300 hover:text-white transition-colors"
      >
        <ExternalLink size={15} aria-hidden="true" />
        Backend
      </a>
    )}
  </div>
);
