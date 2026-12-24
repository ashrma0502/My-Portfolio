import { motion } from 'framer-motion';
import { SKILLS } from '../lib/constants';
import { SkillsScene } from '../components/SkillsScene';

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden scroll-mt-20">
      <SkillsScene />

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyanLight mb-3">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Technical Skills
            </h2>
            <p className="text-white/70 max-w-xl mx-auto">
              Every technology listed here maps directly to shipped projects or verified credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((skillGroup, idx) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-card p-6 sm:p-7 rounded-3xl border border-white/10 hover:border-accent-cyan/35 transition-colors"
              >
                <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-6 h-1 bg-gradient-to-r from-primary to-accent-cyan rounded-full shrink-0"
                  />
                  {skillGroup.category}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white/85 font-medium hover:bg-white/10 hover:border-primary/40 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
