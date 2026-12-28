import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowUpRight } from 'lucide-react';
import { HERO_REEL_CUTS, STUDIO_METRICS } from '../data/studioData';

interface HeroTimelineProps {
  onWatchShowreel: (initialIndex?: number) => void;
}

const TOTAL_DURATION = 80;
const WAVEFORM_BARS = [
  24, 48, 36, 72, 58, 86, 40, 62, 92, 54, 34, 78, 66, 44, 88, 52,
  30, 74, 96, 60, 42, 68, 82, 38, 56, 90, 46, 70, 64, 32, 76, 50,
  84, 42, 66, 94, 58, 36, 78, 48, 86, 52, 68, 34, 72, 88, 44, 62,
];

function formatTimecode(totalSeconds: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION, totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  const frames = Math.floor((clamped % 1) * 24);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `00:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

export function HeroTimeline({ onWatchShowreel }: HeroTimelineProps) {
  const [playhead, setPlayhead] = useState(4.2);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPlaying || isDragging) return;
    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      setPlayhead((prev) => (((prev + dt * 3.2) % TOTAL_DURATION) + TOTAL_DURATION) % TOTAL_DURATION);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, isDragging]);

  const safePlayhead = ((playhead % TOTAL_DURATION) + TOTAL_DURATION) % TOTAL_DURATION;
  const activeCutIndex = Math.max(
    0,
    Math.min(HERO_REEL_CUTS.length - 1, Math.floor(safePlayhead / 20))
  );
  const activeCut = HERO_REEL_CUTS[activeCutIndex] ?? HERO_REEL_CUTS[0];
  const progressPct = (safePlayhead / TOTAL_DURATION) * 100;

  const updateFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setPlayhead(ratio * TOTAL_DURATION);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setIsPlaying(false);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setIsDragging(false);

  return (
    <section
      id="top"
      className="relative pt-28 md:pt-32 pb-16 md:pb-24 px-6 md:px-10 max-w-[1400px] mx-auto"
    >
      {/* Split-Screen Balanced Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Kinetic Monochrome Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col justify-between py-2"
        >
          <div>
            <p className="text-sm text-white/60 tracking-wide mb-6 flex items-center gap-2">
              <span>Film Editing &amp; Motion Studio</span>
              <span aria-hidden="true">·</span>
              <span>Mumbai / London</span>
            </p>

            <h1 className="font-display font-semibold text-white leading-[1.02] tracking-[-0.035em] text-[clamp(2.65rem,4.6vw,4.35rem)]">
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                className="block"
              >
                Precision cuts
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
                className="block text-white/70"
              >
                engineered to
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
                className="block"
              >
                move audiences.
              </motion.span>
            </h1>

            <p className="mt-6 text-base md:text-[17px] leading-[1.6] text-white/65 max-w-[44ch]">
              KP Visuals cuts lyrical edits, kinetic title sequences, Meta ads, and event aftermovies with rhythmic discipline and glass-smooth motion.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onWatchShowreel(activeCutIndex)}
              data-cursor="Play"
              className="glass-sheen inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-md bg-white hover:bg-zinc-200 text-[#050506] text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Play className="w-4 h-4 fill-current" />
              Watch 2026 Showreel
            </button>

            <a
              href="#works"
              className="group inline-flex items-center gap-1.5 h-12 px-5 rounded-md glass-chip-control text-sm font-medium text-white transition-all whitespace-nowrap shrink-0"
            >
              Explore Works
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Frosted Glass 24fps Timeline Scrubber Stage */}
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(6% 0% 0% 0% round 16px)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="lg:col-span-7 flex flex-col justify-between glass-panel rounded-2xl overflow-hidden"
        >
          {/* Active Monitor Viewport */}
          <button
            type="button"
            onClick={() => onWatchShowreel(activeCutIndex)}
            data-cursor="Watch"
            className="relative flex-1 min-h-[290px] sm:min-h-[360px] lg:min-h-[410px] w-full overflow-hidden text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
            aria-label={`Play showreel starting at ${activeCut.title}`}
          >
            <div className="absolute inset-0 bg-[#050506]">
              <video
                key={activeCut.video}
                ref={(el) => {
                  if (el) {
                    el.defaultMuted = true;
                    el.muted = true;
                  }
                }}
                src={activeCut.video}
                poster={activeCut.image}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={activeCut.alt}
                className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
                  activeCut.portrait ? 'object-contain bg-[#050506]' : 'object-cover'
                }`}
              />
            </div>

            {/* Measured Monochrome Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/90 via-transparent to-[#050506]/35 pointer-events-none" />

            {/* Subtle Corner Framing Marks */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono tabular-nums text-white/90 pointer-events-none">
              <span className="bg-black/45 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md">
                {formatTimecode(playhead)}
              </span>
              <span className="bg-black/45 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md">
                {activeCut.ratio} · {activeCut.fps}
              </span>
            </div>

            {/* Bottom Frame Caption */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 pointer-events-none">
              <div>
                <p className="text-xs text-white/75 mb-1">
                  {activeCut.client} · {activeCut.discipline}
                </p>
                <p className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {activeCut.title}
                </p>
              </div>
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white group-hover:bg-white group-hover:text-[#050506] transition-all duration-300 shrink-0">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
            </div>
          </button>

          {/* Frosted Glass Timeline Scrubber Console */}
          <div className="p-4 sm:p-5 glass-bar">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause preview timeline' : 'Play preview timeline'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md glass-chip-control text-white transition-colors shrink-0 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
                <p className="text-xs text-white/65 truncate">
                  {activeCut.note}
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-white/65 shrink-0">
                Cut 0{activeCutIndex + 1} / 04
              </span>
            </div>

            <div
              ref={trackRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              data-cursor="Scrub"
              role="slider"
              aria-label="Showreel preview timeline"
              aria-valuemin={0}
              aria-valuemax={TOTAL_DURATION}
              aria-valuenow={Math.round(playhead)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  setIsPlaying(false);
                  setPlayhead((p) => Math.min(TOTAL_DURATION - 0.1, p + 4));
                } else if (e.key === 'ArrowLeft') {
                  setIsPlaying(false);
                  setPlayhead((p) => Math.max(0, p - 4));
                }
              }}
              className="relative h-14 rounded-lg bg-white/[0.03] border border-white/12 overflow-hidden cursor-ew-resize select-none touch-none"
            >
              <div className="absolute inset-0 grid grid-cols-4 divide-x divide-white/10">
                {HERO_REEL_CUTS.map((cut, i) => (
                  <button
                    key={cut.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPlaying(false);
                      setPlayhead(cut.timecodeStart + 1.5);
                    }}
                    className={`relative h-full px-2 pt-1.5 text-left transition-colors ${
                      i === activeCutIndex ? 'bg-white/[0.11]' : 'hover:bg-white/[0.04]'
                    }`}
                    aria-label={`Jump to ${cut.title}`}
                  >
                    <span
                      className={`block text-[10px] font-mono truncate ${
                        i === activeCutIndex ? 'text-white' : 'text-white/45'
                      }`}
                    >
                      0{i + 1} · {cut.title.split(' — ')[0]}
                    </span>
                  </button>
                ))}
              </div>

              <div className="absolute inset-x-0 bottom-1.5 h-6 px-1 flex items-end gap-[2px] pointer-events-none">
                {WAVEFORM_BARS.map((height, idx) => {
                  const barPct = (idx / WAVEFORM_BARS.length) * 100;
                  const passed = barPct <= progressPct;
                  return (
                    <span
                      key={idx}
                      className={`flex-1 rounded-[1px] transition-colors duration-100 ${
                        passed ? 'bg-white' : 'bg-white/20'
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  );
                })}
              </div>

              {/* Pure White Playhead Needle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)] pointer-events-none will-change-transform"
                style={{ left: `${progressPct}%`, transform: 'translateX(-1px)' }}
              >
                <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-Width 4-Column Frosted Glass Metrics Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
        className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {STUDIO_METRICS.map((item) => (
          <div
            key={item.label}
            className="glass-panel-subtle glass-sheen rounded-xl p-5 space-y-1.5 transition-colors hover:border-white/25"
          >
            <p className="font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums tracking-tight">
              {item.value}
            </p>
            <p className="text-xs sm:text-sm text-white/60 leading-snug">
              {item.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
