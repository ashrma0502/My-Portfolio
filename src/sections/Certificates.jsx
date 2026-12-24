import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, ExternalLink, Calendar, Eye } from 'lucide-react';
import { CertificateModal } from '../components/CertificateModal';

export const Certificates = ({ certificates = [] }) => {
  const [selectedCert, setSelectedCert] = useState(null);

  // Support both enriched credential entries and legacy { issuer, folder } objects.
  const hasRichSchema = useMemo(
    () => certificates.some((c) => Boolean(c.title)),
    [certificates]
  );

  const featuredCerts = useMemo(
    () => certificates.filter((c) => c.featured),
    [certificates]
  );

  const additionalCerts = useMemo(
    () => certificates.filter((c) => !c.featured),
    [certificates]
  );

  if (!certificates || certificates.length === 0) return null;

  return (
    <section
      id="certificates"
      className="py-24 relative z-10 bg-background-secondary/35 scroll-mt-20"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyanLight mb-3">
              Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Certifications &amp; Verification
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Industry certifications and skill assessments highlighted first, with
              training and course completions grouped cleanly below.
            </p>
          </div>

          {hasRichSchema ? (
            <>
              {featuredCerts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  {featuredCerts.map((cert, idx) => (
                    <motion.button
                      key={`${cert.issuer}-${cert.title}-${idx}`}
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      data-interactive="true"
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      whileHover={{ y: -4 }}
                      className="text-left glass-card rounded-3xl p-6 border border-primary/30 hover:border-accent-cyan/60 transition-colors flex flex-col h-full group relative overflow-hidden"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent-cyan/10 pointer-events-none"
                      />

                      <div className="relative flex items-center justify-between gap-2 mb-5">
                        <span className="w-11 h-11 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center">
                          <ShieldCheck
                            size={22}
                            aria-hidden="true"
                            className="text-accent-cyanLight"
                          />
                        </span>
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/85">
                          {cert.category || 'Verified'}
                        </span>
                      </div>

                      <div className="relative flex-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-accent-cyanLight mb-1">
                          {cert.issuer}
                        </p>
                        <h3 className="text-xl font-bold text-white leading-snug mb-2">
                          {cert.title}
                        </h3>
                        {cert.date && (
                          <p className="inline-flex items-center gap-1.5 text-xs text-white/70 mb-3">
                            <Calendar size={12} aria-hidden="true" />
                            Issued {cert.date}
                          </p>
                        )}
                        {cert.credentialId && (
                          <p className="text-xs font-mono text-white/65">
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      <div className="relative mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-accent-cyanLight">
                        <span className="inline-flex items-center gap-1.5">
                          <Eye size={14} aria-hidden="true" />
                          View &amp; Verify
                        </span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}

              {additionalCerts.length > 0 && (
                <div>
                  <h3 className="text-base font-semibold text-white/90 mb-4">
                    Programs &amp; Additional Credentials
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {additionalCerts.map((cert, idx) => (
                      <button
                        key={`${cert.issuer}-${cert.title}-${idx}`}
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        data-interactive="true"
                        className="text-left glass rounded-2xl p-5 border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between gap-4 group"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[11px] font-medium text-accent-cyanLight">
                              {cert.issuer}
                            </span>
                            {cert.date && (
                              <span className="text-[11px] text-white/65 shrink-0">
                                {cert.date}
                              </span>
                            )}
                          </div>
                          <h4 className="text-base font-semibold text-white leading-snug mb-1.5">
                            {cert.title}
                          </h4>
                          {cert.note && (
                            <p className="text-xs text-white/60 leading-relaxed">
                              {cert.note}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-xs text-white/75 group-hover:text-white transition-colors pt-3 border-t border-white/10">
                          <span className="font-mono text-[11px] text-white/60">
                            {cert.credentialId ? `ID: ${cert.credentialId}` : cert.category}
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-accent-cyanLight">
                            Details <Eye size={12} aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert, idx) => (
                <motion.a
                  key={`${cert.issuer}-${idx}`}
                  href={cert.folder}
                  target="_blank"
                  rel="noreferrer"
                  data-interactive="true"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-6 flex flex-col items-center justify-center text-center group border border-white/10 hover:border-primary/40 transition-colors"
                >
                  <Award size={40} aria-hidden="true" className="text-primary-light mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">{cert.issuer}</h3>
                  <span className="inline-flex items-center gap-1 text-xs font-medium tracking-wider text-accent-cyanLight uppercase mt-1">
                    View Directory <ExternalLink size={12} aria-hidden="true" />
                  </span>
                </motion.a>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
};
