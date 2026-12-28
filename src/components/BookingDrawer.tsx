import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail, Copy, Check } from 'lucide-react';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_NUMBER = '9625221755';
const CONTACT_EMAIL = 'kpvisuals001@gmail.com';

export function BookingDrawer({ isOpen, onClose }: BookingDrawerProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-[#050506]/75 backdrop-blur-md flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] h-full bg-[#09090B]/88 backdrop-blur-2xl border-l border-white/14 flex flex-col overflow-y-auto shadow-[0_0_80px_rgba(255,255,255,0.06)]"
          >
            <div className="px-6 py-5 border-b border-white/12 flex items-center justify-between">
              <div>
                <h2
                  id="booking-drawer-title"
                  className="font-display text-xl font-semibold text-white"
                >
                  Book a Cut
                </h2>
                <p className="text-xs text-white/55 mt-0.5">
                  Reach KP Visuals directly to start your edit.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md glass-chip-control text-white hover:bg-white hover:text-[#050506] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-center gap-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl glass-panel glass-sheen p-6 space-y-5"
              >
                <div className="w-11 h-11 rounded-full bg-white text-[#050506] flex items-center justify-center">
                  <Phone className="w-5 h-5" strokeWidth={2.2} />
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-white/50 mb-1.5">
                    Call or Message
                  </p>
                  <a
                    href={`tel:${CONTACT_NUMBER}`}
                    className="font-mono text-3xl font-semibold tracking-tight text-white hover:text-white/80 transition-colors tabular-nums"
                  >
                    {CONTACT_NUMBER}
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${CONTACT_NUMBER}`}
                    className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-md bg-white hover:bg-white/85 text-[#050506] text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_NUMBER, 'phone')}
                    className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-md glass-chip-control text-white hover:bg-white/15 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'phone' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy Number'}</span>
                  </button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl glass-panel glass-sheen p-6 space-y-5"
              >
                <div className="w-11 h-11 rounded-full bg-white text-[#050506] flex items-center justify-center">
                  <Mail className="w-5 h-5" strokeWidth={2.2} />
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-white/50 mb-1.5">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-mono text-lg sm:text-xl font-medium tracking-tight text-white hover:text-white/80 transition-colors break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-md bg-white hover:bg-white/85 text-[#050506] text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                    className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-md glass-chip-control text-white hover:bg-white/15 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedField === 'email' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedField === 'email' ? 'Copied' : 'Copy Email'}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
