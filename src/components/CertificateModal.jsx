import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Copy, Check, FileText, ShieldCheck } from 'lucide-react';

const CertificateModalContent = ({ certificate, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showLargePreview, setShowLargePreview] = useState(() =>
    Boolean(!certificate.largeAsset)
  );
  const [imgError, setImgError] = useState(false);

  const handleCopyId = async () => {
    if (!certificate.credentialId) return;
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable.
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.22 }}
      onClick={(e) => e.stopPropagation()}
      data-lenis-prevent
      className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-background-secondary border border-white/15 shadow-2xl p-6 sm:p-8 relative"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close certificate details"
        data-interactive="true"
        className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white flex items-center justify-center transition-colors"
      >
        <X size={18} aria-hidden="true" />
      </button>

      <div className="pr-10">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {certificate.category && (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 border border-primary/40 text-white">
              {certificate.category}
            </span>
          )}
          {certificate.date && (
            <span className="text-xs text-white/70">{certificate.date}</span>
          )}
        </div>

        <h3
          id="cert-modal-title"
          className="text-2xl font-bold text-white leading-snug"
        >
          {certificate.title || certificate.issuer}
        </h3>
        <p className="mt-1 text-accent-cyanLight font-medium">
          {certificate.issuer}
        </p>
        {certificate.note && (
          <p className="mt-3 text-sm text-white/70 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5">
            {certificate.note}
          </p>
        )}
      </div>

      {certificate.credentialId && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/5 border border-white/10 px-4 py-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-white/60">
              Credential / Certificate ID
            </div>
            <code className="text-sm text-white font-mono">
              {certificate.credentialId}
            </code>
          </div>
          <button
            type="button"
            onClick={handleCopyId}
            data-interactive="true"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
          >
            {copied ? (
              <>
                <Check size={14} aria-hidden="true" className="text-accent-green" />
                Copied
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                Copy ID
              </>
            )}
          </button>
        </div>
      )}

      <div className="mt-6">
        {certificate.fileType === 'image' && certificate.previewUrl ? (
          showLargePreview && !imgError ? (
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <img
                src={certificate.previewUrl}
                alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-auto block"
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-6 text-center space-y-3">
              <p className="text-sm text-white/75">
                {imgError
                  ? 'Preview could not be loaded. Open the original file on GitHub below.'
                  : 'High-resolution original image (1–4 MB). Click below to load preview on demand.'}
              </p>
              {!imgError && (
                <button
                  type="button"
                  onClick={() => setShowLargePreview(true)}
                  data-interactive="true"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-medium text-white transition-colors"
                >
                  Load Image Preview
                </button>
              )}
            </div>
          )
        ) : (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
              <FileText size={24} aria-hidden="true" className="text-primary-light" />
            </div>
            <div className="text-sm text-white/80">
              This credential is stored as an official PDF document. Use the link
              below to view or verify it on{' '}
              <span className="text-white font-medium">
                {certificate.verifyLabel || 'GitHub'}
              </span>
              .
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-3">
        {(certificate.fileUrl || certificate.folder) && (
          <a
            href={certificate.fileUrl || certificate.folder}
            target="_blank"
            rel="noreferrer"
            data-interactive="true"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-light text-sm font-medium text-white transition-colors"
          >
            <ExternalLink size={16} aria-hidden="true" />
            {certificate.fileType === 'pdf' ? 'Open Certificate PDF' : 'Open Original File'}
          </a>
        )}
        {certificate.verifyUrl && (
          <a
            href={certificate.verifyUrl}
            target="_blank"
            rel="noreferrer"
            data-interactive="true"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent-cyan/20 hover:bg-accent-cyan/30 border border-accent-cyan/40 text-sm font-medium text-accent-cyanLight transition-colors"
          >
            <ShieldCheck size={16} aria-hidden="true" />
            Verify ({certificate.verifyLabel || 'Issuer'})
          </a>
        )}
      </div>
    </motion.div>
  );
};

export const CertificateModal = ({ certificate, onClose }) => {
  useEffect(() => {
    if (!certificate) return;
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
  }, [certificate, onClose]);

  const modalKey = certificate
    ? certificate.credentialId || `${certificate.issuer}-${certificate.title}`
    : 'empty';

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <CertificateModalContent
            key={modalKey}
            certificate={certificate}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
