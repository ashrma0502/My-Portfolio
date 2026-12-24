import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Mail, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { PROFILE } from '../lib/constants';

const MAX_MESSAGE_LENGTH = 2000;

export const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [messageText, setMessageText] = useState('');
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const scheduleReset = (delayMs = 5000) => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      setStatus('idle');
      setErrorMsg('');
    }, delayMs);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable.
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus('error');
      setErrorMsg(
        `The contact form is not configured right now. Please email me directly at ${PROFILE.email}.`
      );
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const formData = new FormData(form);
    // Honeypot check: Web3Forms ignores submissions with botcheck set, bail early locally too.
    if (formData.get('botcheck')) {
      setStatus('success');
      form.reset();
      setMessageText('');
      scheduleReset();
      return;
    }

    formData.append('access_key', accessKey);
    formData.append('subject', 'New Portfolio Contact Inquiry');
    formData.append('from_name', 'Portfolio Website');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        form.reset();
        setMessageText('');
        scheduleReset(6000);
      } else {
        setStatus('error');
        setErrorMsg(
          data.message ||
            `Could not send your message right now. Please email me directly at ${PROFILE.email}.`
        );
      }
    } catch {
      setStatus('error');
      setErrorMsg(
        `Network error while sending. Please try again or email ${PROFILE.email} directly.`
      );
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 scroll-mt-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyanLight mb-3">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Get In Touch
            </h2>
            <p className="text-base sm:text-lg text-white/75 max-w-xl mx-auto">
              Open to internships, collaborative builds, and engineering conversations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div className="space-y-5">
              <h3 className="text-xl font-semibold text-white mb-4">
                Connect directly
              </h3>

              <div className="flex items-center justify-between gap-3 glass rounded-2xl p-4 border border-white/10">
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-interactive="true"
                  className="flex items-center gap-4 text-white/85 hover:text-white transition-colors min-w-0"
                >
                  <span className="w-11 h-11 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center shrink-0">
                    <Mail size={19} aria-hidden="true" className="text-primary-light" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-white/65">Email</div>
                    <div className="font-medium truncate">{PROFILE.email}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-interactive="true"
                  className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-white inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" className="text-accent-green" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                data-interactive="true"
                className="flex items-center gap-4 glass rounded-2xl p-4 border border-white/10 hover:border-accent-cyan/40 text-white/85 hover:text-white transition-all"
              >
                <span className="w-11 h-11 rounded-full bg-accent-cyan/15 border border-accent-cyan/35 flex items-center justify-center shrink-0">
                  <LinkedinIcon size={19} className="text-accent-cyanLight" />
                </span>
                <div>
                  <div className="text-xs text-white/65">LinkedIn</div>
                  <div className="font-medium">{PROFILE.linkedinHandle}</div>
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-interactive="true"
                className="flex items-center gap-4 glass rounded-2xl p-4 border border-white/10 hover:border-accent-pink/40 text-white/85 hover:text-white transition-all"
              >
                <span className="w-11 h-11 rounded-full bg-accent-pink/15 border border-accent-pink/35 flex items-center justify-center shrink-0">
                  <GithubIcon size={19} className="text-pink-300" />
                </span>
                <div>
                  <div className="text-xs text-white/65">GitHub</div>
                  <div className="font-medium">{PROFILE.githubHandle}</div>
                </div>
              </a>
            </div>

            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden">
              <div aria-live="polite" className="sr-only">
                {status === 'submitting' && 'Sending your message.'}
                {status === 'success' && 'Message sent successfully.'}
                {status === 'error' && errorMsg}
              </div>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-background-secondary/95 backdrop-blur-xl z-20 p-6 text-center"
                >
                  <CheckCircle
                    size={56}
                    aria-hidden="true"
                    className="text-accent-cyanLight mb-4"
                  />
                  <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-white/75 mb-5 max-w-xs">
                    Thank you for reaching out. I will get back to you as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    data-interactive="true"
                    className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-sm font-medium text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                {/* Honeypot anti-spam field */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {status === 'error' && errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl bg-red-500/15 border border-red-400/40 p-3.5 text-sm text-red-100"
                  >
                    <AlertCircle size={18} aria-hidden="true" className="shrink-0 mt-0.5 text-red-300" />
                    <div>
                      <p>{errorMsg}</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-block mt-1 underline text-white hover:text-accent-cyanLight"
                      >
                        Open email client
                      </a>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    data-interactive="true"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/45 focus:outline-none focus:border-primary focus:bg-white/10 transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    data-interactive="true"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/45 focus:outline-none focus:border-primary focus:bg-white/10 transition-colors"
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="message" className="block text-sm font-medium text-white/80">
                      Message
                    </label>
                    <span className="text-xs text-white/60">
                      {messageText.length} / {MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    required
                    maxLength={MAX_MESSAGE_LENGTH}
                    rows={5}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    data-interactive="true"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-white/45 focus:outline-none focus:border-primary focus:bg-white/10 transition-colors resize-y"
                    placeholder="Share a role, project idea, or question..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  data-interactive="true"
                  className="w-full bg-gradient-to-r from-primary to-accent-cyan hover:from-primary-light hover:to-accent-cyanLight text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:hover:scale-100"
                >
                  {status === 'submitting' ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      Send Message <Send size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
