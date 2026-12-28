import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { HERO_REEL_CUTS } from '../data/studioData';

interface ShowreelLightboxProps {
  isOpen: boolean;
  initialCutIndex: number;
  onClose: () => void;
}

export function ShowreelLightbox({
  isOpen,
  initialCutIndex,
  onClose,
}: ShowreelLightboxProps) {
  const [cutIdx, setCutIdx] = useState(0);
  const [muted, setMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isOpen) {
      const safeIdx = Math.max(0, Math.min(HERO_REEL_CUTS.length - 1, initialCutIndex));
      setCutIdx(safeIdx);
      setMuted(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialCutIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCutIdx((i) => (i + 1) % HERO_REEL_CUTS.length);
      if (e.key === 'ArrowLeft') setCutIdx((i) => (i - 1 + HERO_REEL_CUTS.length) % HERO_REEL_CUTS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const cut = HERO_REEL_CUTS[cutIdx] ?? HERO_REEL_CUTS[0];

  const handleEnded = () => {
    setCutIdx((i) => (i + 1) % HERO_REEL_CUTS.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] bg-[#050506]/94 backdrop-blur-2xl flex flex-col justify-between p-5 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="KP Visuals 2026 Showreel"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm text-white/80 flex items-center gap-3">
              <span className="font-display font-semibold text-white">KP Visuals</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-white/60">Chapter 0{cutIdx + 1}: {cut.title}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !muted;
                  setMuted(next);
                  if (videoRef.current) videoRef.current.muted = next;
                }}
                aria-label={muted ? 'Unmute showreel' : 'Mute showreel'}
                className="inline-flex items-center gap-1.5 h-10 px-3 rounded-md glass-chip-control text-white hover:bg-white hover:text-[#050506] text-xs font-medium transition-colors cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{muted ? 'Unmute' : 'Sound On'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close showreel"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-white text-[#050506] hover:bg-white/85 text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Real Uploaded Video Player */}
          <div className="relative flex-1 my-5 max-w-[1280px] w-full mx-auto rounded-2xl overflow-hidden glass-panel flex items-center justify-center min-h-0">
            <video
              key={cut.video}
              ref={videoRef}
              src={cut.video}
              poster={cut.image}
              controls
              autoPlay
              muted={muted}
              playsInline
              onEnded={handleEnded}
              className="w-full h-full max-h-[70vh] object-contain bg-[#050506]"
            />
          </div>

          {/* Chapter Switcher */}
          <div className="max-w-[1280px] w-full mx-auto space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {HERO_REEL_CUTS.map((ch, idx) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setCutIdx(idx)}
                  className={`text-left px-3 py-2 rounded-md border text-xs transition-all cursor-pointer truncate ${
                    idx === cutIdx
                      ? 'bg-white/14 border-white/45 text-white'
                      : 'bg-white/[0.03] border-white/12 text-white/55 hover:text-white hover:border-white/25'
                  }`}
                >
                  0{idx + 1}. {ch.title}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => setCutIdx((i) => (i - 1 + HERO_REEL_CUTS.length) % HERO_REEL_CUTS.length)}
                aria-label="Previous chapter"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full glass-chip-control text-white hover:bg-white hover:text-[#050506] transition-colors cursor-pointer"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCutIdx((i) => (i + 1) % HERO_REEL_CUTS.length)}
                aria-label="Next chapter"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full glass-chip-control text-white hover:bg-white hover:text-[#050506] transition-colors cursor-pointer"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
