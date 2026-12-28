import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2, X } from 'lucide-react';

interface PartyChapter {
  time: number;
  label: string;
  detail: string;
}

const PARTY_VIDEO = '/assets/aistudio/party_halloween_web.mp4';
const PARTY_POSTER = '/assets/aistudio/party_halloween_poster.jpg';

const PARTY_CHAPTERS: PartyChapter[] = [
  { time: 0, label: 'Venue & Decor Reveal', detail: 'Fast whip-cuts across props, treats, and banners' },
  { time: 6, label: 'Costume & Makeup Prep', detail: 'Tight macro detail shots locked to intro vocals' },
  { time: 13, label: 'Games & Crowd Energy', detail: 'Rhythmic match-cuts capturing candid reactions' },
  { time: 21, label: 'Beat Drop & Group Finale', detail: 'Jump-scare transition into balloon toss outro' },
];

function formatSeconds(s: number): string {
  const safe = Number.isFinite(s) && s > 0 ? s : 0;
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(mins)}:${pad(secs)}`;
}

interface PartyEditsProps {
  onOpenBooking: () => void;
}

export function PartyEdits({ onOpenBooking }: PartyEditsProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [hasError, setHasError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);

  const attemptPlay = useCallback((el: HTMLVideoElement | null, muted: boolean) => {
    if (!el) return;
    el.defaultMuted = muted;
    el.muted = muted;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => setIsPlaying(true)).catch(() => {
        if (!muted) {
          el.muted = true;
          setIsMuted(true);
          el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else {
          setIsPlaying(false);
        }
      });
    }
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.defaultMuted = isMuted;
      vid.muted = isMuted;
    }
  }, [isMuted]);

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      userPausedRef.current = false;
      attemptPlay(vid, isMuted);
    } else {
      userPausedRef.current = true;
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (vid) {
      vid.defaultMuted = next;
      vid.muted = next;
      if (!next && vid.paused) {
        userPausedRef.current = false;
        vid.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const seekTo = (time: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    userPausedRef.current = false;
    const target = Math.max(0, Math.min(duration || 30, time));
    try {
      vid.currentTime = target;
    } catch {
      // Ignore if metadata not ready
    }
    setCurrentTime(target);
    attemptPlay(vid, isMuted);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="party-edits"
      className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Portrait 9:16 Vertical Glass Reel Frame */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-start"
        >
          <div className="w-full max-w-[390px] rounded-2xl overflow-hidden glass-panel">
            <div className="relative aspect-[9/16] w-full bg-[#050506] overflow-hidden">
              {hasError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white/60">
                  <p className="font-display text-lg text-white mb-2">Unable to load video</p>
                  <button
                    type="button"
                    onClick={() => {
                      setHasError(false);
                      const vid = videoRef.current;
                      if (vid) {
                        vid.load();
                        attemptPlay(vid, true);
                      }
                    }}
                    className="h-9 px-4 rounded-md bg-white text-[#050506] text-xs font-semibold cursor-pointer"
                  >
                    Retry Playback
                  </button>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  src={PARTY_VIDEO}
                  poster={PARTY_POSTER}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onClick={togglePlay}
                  onCanPlay={(e) => {
                    if (!lightboxOpen && !userPausedRef.current && e.currentTarget.paused) {
                      attemptPlay(e.currentTarget, isMuted);
                    }
                  }}
                  onLoadedMetadata={(e) => {
                    const d = e.currentTarget.duration;
                    if (Number.isFinite(d) && d > 0) setDuration(d);
                    e.currentTarget.muted = isMuted;
                  }}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => setHasError(true)}
                  data-cursor={isPlaying ? 'Pause' : 'Play'}
                  className="w-full h-full object-cover cursor-pointer"
                />
              )}

              {!isPlaying && !hasError && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play party edit reel"
                  className="absolute inset-0 flex items-center justify-center bg-black/35 hover:bg-black/25 transition-colors cursor-pointer"
                >
                  <span className="w-16 h-16 rounded-full bg-white text-[#050506] flex items-center justify-center shadow-2xl">
                    <Play className="w-7 h-7 fill-current ml-0.5" />
                  </span>
                </button>
              )}

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono tabular-nums text-white pointer-events-none">
                <span className="bg-black/50 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md">
                  {formatSeconds(currentTime)} / {formatSeconds(duration)}
                </span>
                <span className="bg-black/50 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md">
                  9:16
                </span>
              </div>
            </div>

            <div className="p-4 glass-bar space-y-3">
              <button
                type="button"
                aria-label="Seek party edit timeline"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  seekTo(ratio * duration);
                }}
                className="relative w-full h-3 flex items-center cursor-pointer"
              >
                <span className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                  <span
                    className="block h-full bg-white transition-all duration-75"
                    style={{ width: `${progressPct}%` }}
                  />
                </span>
              </button>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause party edit' : 'Play party edit'}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white text-[#050506] hover:bg-zinc-200 transition-colors cursor-pointer shrink-0"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute party edit' : 'Mute party edit'}
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md glass-chip-control text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isMuted ? 'Unmute' : 'Sound On'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    videoRef.current?.pause();
                    userPausedRef.current = true;
                    setIsPlaying(false);
                    setLightboxOpen(true);
                  }}
                  aria-label="Expand party edit fullscreen"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md glass-chip-control text-white transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="lg:col-span-7 space-y-8"
        >
          <div>
            <p className="text-sm text-white/55 mb-2">Party Edits</p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-tight">
              High-energy recaps built for vertical feeds.
            </h2>
            <p className="mt-4 text-base text-white/65 leading-relaxed max-w-[54ch]">
              Our office Halloween aftermovie cuts venue setup, costume prep, party games, and a beat-drop finale into thirty high-retention seconds graded for crisp mobile playback.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-white/55">
              <span>9:16 Vertical Reel</span>
              <span aria-hidden="true">·</span>
              <span>00:30 Runtime</span>
              <span aria-hidden="true">·</span>
              <span>Event Aftermovie</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
            {PARTY_CHAPTERS.map((chapter, idx) => {
              const nextTime = PARTY_CHAPTERS[idx + 1]?.time ?? duration + 1;
              const isActive = currentTime >= chapter.time && currentTime < nextTime;
              return (
                <button
                  key={chapter.label}
                  type="button"
                  onClick={() => seekTo(chapter.time)}
                  className={`glass-sheen text-left p-4 rounded-xl border backdrop-blur-md transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white/14 border-white/45 text-white'
                      : 'bg-white/[0.03] border-white/10 text-white/65 hover:text-white hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="font-display text-sm font-semibold">{chapter.label}</span>
                    <span className="font-mono text-[11px] tabular-nums text-white/85 shrink-0">
                      00:{String(chapter.time).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed">{chapter.detail}</p>
                </button>
              );
            })}
          </div>

          <div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="glass-sheen inline-flex items-center justify-center h-12 px-6 rounded-md bg-white hover:bg-zinc-200 text-[#050506] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Book an Event Recap Edit
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] bg-[#050506]/94 backdrop-blur-2xl flex flex-col p-5 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Halloween Party Aftermovie"
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="text-sm text-white font-display font-semibold">
                Halloween Party Edit
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen party edit"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md glass-chip-control text-white text-xs font-medium transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center min-h-0"
            >
              <video
                src={PARTY_VIDEO}
                poster={PARTY_POSTER}
                controls
                autoPlay
                loop
                playsInline
                className="h-full max-h-[82vh] aspect-[9/16] object-contain rounded-xl border border-white/15 bg-[#050506]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
