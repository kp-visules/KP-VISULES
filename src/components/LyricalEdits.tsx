import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2, X } from 'lucide-react';

interface BeatChapter {
  time: number;
  label: string;
  technique: string;
}

interface LyricalEditItem {
  id: string;
  title: string;
  subtitle: string;
  video: string;
  poster: string;
  durationLabel: string;
  fps: string;
  ratio: string;
  summary: string;
  chapters: BeatChapter[];
}

const LYRICAL_EDITS: LyricalEditItem[] = [
  {
    id: 'shikari-lyrical',
    title: 'Shikari — Lyrical Edit',
    subtitle: 'Beat-Locked Kinetic Typography · Master Cut',
    video: '/assets/aistudio/shikari_web.mp4',
    poster: '/assets/aistudio/shikari_poster.jpg',
    durationLabel: '00:20',
    fps: '30 fps',
    ratio: '4:3',
    summary:
      'High-voltage lyrical visual built with glass-shatter mask reveals, extruded crimson display typography, speed-ramped supercar wipes, and 3D orbital tracking overlays.',
    chapters: [
      { time: 0, label: 'Glass Shatter Reveal', technique: 'Fractured alpha matte · Electric cyan glow' },
      { time: 2, label: '3D Extruded Typography', technique: 'Rotoscoped depth pass · Crimson bloom' },
      { time: 9, label: 'Strobe Cut Sequence', technique: 'Beat-locked kinetic slam · High contrast' },
      { time: 15, label: 'Wireframe Tracking Outro', technique: '3D camera solve · Dashed orbit paths' },
    ],
  },
  {
    id: 'gulabo-lyrical',
    title: 'Gulabo — Kinetic Edit',
    subtitle: 'Yashu × Arpit Bala · Editorial Lyric Film',
    video: '/assets/aistudio/gulabo_web.mp4',
    poster: '/assets/aistudio/gulabo_poster.jpg',
    durationLabel: '00:17',
    fps: '30 fps',
    ratio: '4:3',
    summary:
      'Expressive lyric edit blending glitch displacement, chromatic sweeps, layered rose composites, and monochrome subject cutouts synced to vocal cadence.',
    chapters: [
      { time: 0, label: 'Rose Composite Opener', technique: 'Layered 3D depth · Magenta display type' },
      { time: 4, label: 'Dual-Silhouette Frame', technique: 'Red rim mask · Editorial lyric subtitle' },
      { time: 7, label: 'Monochrome Cutout Sequence', technique: 'High-contrast grain · Script accents' },
      { time: 12, label: 'Climax Frame Hold', technique: 'Drop shadow stack · Clean title outro' },
    ],
  },
  {
    id: 'koka-lyrical',
    title: 'Koka Mexico — Lyrical Cut',
    subtitle: 'Speed-Ramp Transitions · Chromatic Type',
    video: '/assets/aistudio/koka_web.mp4',
    poster: '/assets/aistudio/koka_poster.jpg',
    durationLabel: '00:20',
    fps: '30 fps',
    ratio: '4:3',
    summary:
      'High-tempo lyrical visual mixing neon chromatic glows, bold vertical mask cutouts, directional whip-pan blurs, and frame-locked car reveals.',
    chapters: [
      { time: 0, label: 'Depth Mask Opener', technique: 'Glass-frame type · Chandelier match cut' },
      { time: 5, label: 'Whip-Pan Text Wipe', technique: 'Directional motion blur · Vertical stencil' },
      { time: 10, label: 'Dual-Layer Lyric Slam', technique: 'Script + condensed stack · Red jacket pop' },
      { time: 16, label: 'Low-Angle Finale', technique: 'Horizontal flash sweep · Glitch logo outro' },
    ],
  },
];

function formatSeconds(s: number): string {
  const safe = Number.isFinite(s) && s > 0 ? s : 0;
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const frames = Math.floor((safe % 1) * 30);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

export function LyricalEdits() {
  const [activeId, setActiveId] = useState(LYRICAL_EDITS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(20);
  const [hasError, setHasError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const lightboxVideoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const activeEdit = LYRICAL_EDITS.find((e) => e.id === activeId) ?? LYRICAL_EDITS[0];

  const attemptPlay = useCallback((el: HTMLVideoElement | null, muted: boolean) => {
    if (!el) return;
    el.defaultMuted = muted;
    el.muted = muted;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Fallback: force muted retry so autoplay always succeeds in strict browsers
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
    userPausedRef.current = false;
    setCurrentTime(0);
    setHasError(false);
    const vid = videoRef.current;
    if (vid) {
      vid.load();
      attemptPlay(vid, isMuted);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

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
    const target = Math.max(0, Math.min(duration || 20, time));
    try {
      vid.currentTime = target;
    } catch {
      // Ignore if metadata not yet ready
    }
    setCurrentTime(target);
    attemptPlay(vid, isMuted);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="lyrical-edits"
      className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
      >
        <div>
          <p className="text-sm text-white/55 mb-2">Lyrical Edits</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Words cut directly onto the beat.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Select lyrical edit"
          className="inline-flex flex-wrap items-center gap-1 p-1 glass-panel-subtle rounded-lg self-start lg:self-auto"
        >
          {LYRICAL_EDITS.map((item, idx) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`relative px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#050506]' : 'text-white/60 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeLyricalTab"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 bg-white rounded-md"
                  />
                )}
                <span className="relative z-10">
                  0{idx + 1}. {item.title.split(' — ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 flex flex-col rounded-2xl overflow-hidden glass-panel">
          <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] aspect-[4/3] max-h-[540px] w-full bg-[#050506] overflow-hidden">
            {hasError ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white/60">
                <p className="font-display text-lg text-white mb-2">Unable to load video stream</p>
                <p className="text-xs mb-4">Retry loading {activeEdit.title} directly.</p>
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
                key={activeEdit.video}
                ref={videoRef}
                src={activeEdit.video}
                poster={activeEdit.poster}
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
                className="w-full h-full object-contain mx-auto cursor-pointer bg-[#050506]"
              />
            )}

            {!isPlaying && !hasError && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play lyrical edit video"
                className="absolute inset-0 flex items-center justify-center bg-black/35 hover:bg-black/25 transition-colors cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-white text-[#050506] flex items-center justify-center shadow-2xl">
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </span>
              </button>
            )}

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono tabular-nums text-white pointer-events-none">
              <span className="bg-black/50 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md">
                {formatSeconds(currentTime)}
              </span>
              <span className="bg-black/50 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md">
                {activeEdit.ratio} · {activeEdit.fps}
              </span>
            </div>
          </div>

          <div className="p-4 sm:p-5 glass-bar space-y-3">
            <button
              type="button"
              aria-label="Seek video timeline"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                seekTo(ratio * duration);
              }}
              className="relative w-full h-3 flex items-center cursor-pointer group"
            >
              <span className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                <span
                  className="block h-full bg-white transition-all duration-75"
                  style={{ width: `${progressPct}%` }}
                />
              </span>
            </button>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause lyrical edit' : 'Play lyrical edit'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white text-[#050506] hover:bg-zinc-200 transition-colors cursor-pointer shrink-0"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute lyrical edit' : 'Mute lyrical edit'}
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
                  setIsPlaying(false);
                  setLightboxOpen(true);
                }}
                aria-label="Open lyrical edit fullscreen"
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md glass-chip-control text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Expand</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between glass-panel rounded-2xl p-6">
          <div className="space-y-4">
            <div>
              <p className="text-xs text-white/55 mb-1.5">{activeEdit.subtitle}</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                {activeEdit.title}
              </h3>
            </div>
            <p className="text-sm text-white/65 leading-relaxed">
              {activeEdit.summary}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-xs font-medium text-white/55 mb-3">
              Jump to Beat Breakdown
            </p>
            <div className="space-y-2">
              {activeEdit.chapters.map((chapter, idx) => {
                const nextTime = activeEdit.chapters[idx + 1]?.time ?? duration + 1;
                const isActive = currentTime >= chapter.time && currentTime < nextTime;
                return (
                  <button
                    key={chapter.label}
                    type="button"
                    onClick={() => seekTo(chapter.time)}
                    className={`w-full text-left p-3 rounded-lg border backdrop-blur-md transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white/14 border-white/45 text-white'
                        : 'bg-white/[0.02] border-white/10 text-white/65 hover:text-white hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-sm font-medium">{chapter.label}</span>
                      <span className="font-mono text-[11px] tabular-nums text-white/85 shrink-0">
                        00:{String(chapter.time).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/50">{chapter.technique}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Video Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] bg-[#060608]/96 backdrop-blur-xl flex flex-col p-5 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeEdit.title}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="text-sm text-[#F4F2EE] font-display font-semibold">
                {activeEdit.title}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen lyrical edit"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#191920] hover:bg-[#F4F2EE] hover:text-[#08080A] text-[#F4F2EE] text-xs font-medium transition-colors cursor-pointer"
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
                ref={lightboxVideoRef}
                src={activeEdit.video}
                poster={activeEdit.poster}
                controls
                autoPlay
                loop
                playsInline
                className="w-full h-full max-w-[1200px] max-h-[82vh] object-contain rounded-xl border border-[#232329] bg-[#060608]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
