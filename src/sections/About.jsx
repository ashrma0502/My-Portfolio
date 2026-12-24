import { motion } from 'framer-motion';
import { EXPERTISE } from '../lib/constants';

export const About = () => {
  return (
    <section id="about" className="py-24 relative scroll-mt-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyanLight mb-3">
              Profile
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              About Me
            </h2>
          </div>

          <div className="glass-card rounded-3xl p-7 sm:p-10 md:p-12 mb-12 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent-cyan/10 pointer-events-none"
            />
            <div className="relative space-y-5 text-base sm:text-lg leading-relaxed text-white/80">
              <p>
                I am a B.Tech Computer Science &amp; Engineering (AI &amp; ML) student at{' '}
                <span className="text-white font-medium">GLA University, Greater Noida</span>{' '}
                (2025–2029, 8.4 CGPA in 1st year). I focus on turning ideas into complete,
                well-structured software — from React and Tailwind interfaces to Django,
                FastAPI, and Flask backends backed by PostgreSQL, MySQL, and DuckDB.
              </p>
              <p>
                My recent work spans a real-time payment fraud detection gateway
                (<span className="text-white font-medium">FraudShield</span>), a 12-API
                medallion data platform (<span className="text-white font-medium">Nexus</span>),
                a multithreaded World Bank ETL pipeline, a sensor-fusion sign language
                translator using MediaPipe and ESP32, and a computational workspace backed
                by 57 passing unit tests. Alongside building, I hold{' '}
                <span className="text-white font-medium">
                  Microsoft Azure AI Fundamentals
                </span>
                , <span className="text-white font-medium">Azure Fundamentals</span>, and{' '}
                <span className="text-white font-medium">HackerRank SQL (Intermediate)</span>.
              </p>
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-center text-white">
            What I Build With
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {EXPERTISE.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-primary/40 transition-colors"
              >
                <h4 className="font-semibold text-white mb-1.5">{item.title}</h4>
                <p className="text-sm text-white/70 leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
