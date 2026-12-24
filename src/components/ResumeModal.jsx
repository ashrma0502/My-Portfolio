import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink } from 'lucide-react';
import { PROFILE } from '../lib/constants';

export const ResumeModal = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl h-[86vh] rounded-3xl bg-background-secondary border border-white/15 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-white/10">
              <h3 id="resume-modal-title" className="text-lg font-semibold text-white">
                {PROFILE.name} — Resume
              </h3>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  data-interactive="true"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium bg-white/10 hover:bg-white/15 text-white transition-colors"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <a
                  href={PROFILE.resumePath}
                  download
                  data-interactive="true"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium bg-primary hover:bg-primary-light text-white transition-colors"
                >
                  <Download size={14} aria-hidden="true" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  data-interactive="true"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 text-white flex items-center justify-center transition-colors ml-1"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-background-tertiary">
              <object
                data={PROFILE.resumePath}
                type="application/pdf"
                aria-label="Ayush Sharma Resume PDF preview"
                className="w-full h-full"
              >
                <div className="h-full flex flex-col items-center justify-center p-8 text-center gap-4">
                  <p className="text-white/80 max-w-md">
                    Your browser could not display the inline PDF preview. Use the buttons
                    below to open or download the resume directly.
                  </p>
                  <a
                    href={PROFILE.resumePath}
                    download
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-light text-white font-medium transition-colors"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download Resume (PDF)
                  </a>
                </div>
              </object>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
