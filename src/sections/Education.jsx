import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, MapPin, Calendar, ExternalLink } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../lib/constants';

export const Education = () => {
  return (
    <section id="experience" className="py-24 relative z-10 scroll-mt-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyanLight mb-3">
              Background
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Experience &amp; Education
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Experience & Programs */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2.5">
                <Briefcase size={18} aria-hidden="true" className="text-accent-cyanLight" />
                Internships &amp; Programs
              </h3>
              <div className="space-y-5 border-l border-white/15 pl-6">
                {EXPERIENCE.map((item) => (
                  <article
                    key={`${item.organization}-${item.role}`}
                    className="relative glass-card p-6 rounded-2xl border border-white/10 hover:border-accent-cyan/40 transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-accent-cyan ring-4 ring-background"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-cyanLight">
                        <Calendar size={13} aria-hidden="true" />
                        {item.duration}
                      </span>
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-white/80">
                        {item.type}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white">{item.role}</h4>
                    <p className="text-sm font-medium text-white/75 mb-3">
                      {item.organization}
                    </p>
                    <p className="text-sm text-white/70 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                      {item.credentialId && (
                        <code className="text-[11px] text-white/65 font-mono">
                          ID: {item.credentialId}
                        </code>
                      )}
                      {item.credentialUrl && (
                        <a
                          href={item.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-interactive="true"
                          className="inline-flex items-center gap-1 text-xs font-medium text-accent-cyanLight hover:text-white transition-colors"
                        >
                          Certificate
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2.5">
                <GraduationCap size={20} aria-hidden="true" className="text-primary-light" />
                Education
              </h3>
              <div className="space-y-5 border-l border-white/15 pl-6">
                {EDUCATION.map((edu) => (
                  <article
                    key={`${edu.institution}-${edu.degree}`}
                    className="relative glass-card p-6 rounded-2xl border border-white/10 hover:border-primary/40 transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-7 w-3 h-3 rounded-full bg-primary ring-4 ring-background"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-light">
                        <Calendar size={13} aria-hidden="true" />
                        {edu.duration}
                      </span>
                      {edu.score && (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-accent-green/15 border border-accent-green/30 text-emerald-300">
                          {edu.score}
                        </span>
                      )}
                    </div>

                    <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                    {edu.specialization && (
                      <p className="text-sm font-medium text-accent-cyanLight mb-2">
                        {edu.specialization}
                      </p>
                    )}

                    <div className="flex items-center gap-1.5 text-sm text-white/70 mb-4">
                      <MapPin size={14} aria-hidden="true" />
                      {edu.institution}
                    </div>

                    {edu.description && (
                      <p className="text-sm text-white/70 leading-relaxed">
                        {edu.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
