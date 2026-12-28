import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { MEDIA } from '../data/studioData';

interface ShowreelStageProps {
  onWatchShowreel: () => void;
}

export function ShowreelStage({ onWatchShowreel }: ShowreelStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.42, 0.8], [0.9, 1, 0.96]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [48, 0, -28]);
  const sheenX = useTransform(scrollYProgress, [0.15, 0.75], ['-120%', '140%']);

  return (
    <section
      id="showreel"
      ref={containerRef}
      className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
      >
        <div>
          <p className="text-sm text-white/55 mb-2">Showreel 2026</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Pure motion cut straight from our timeline.
          </h2>
        </div>
        <p className="text-sm text-white/60 max-w-[38ch] leading-relaxed">
          Original lyrical edits, kinetic typography, Meta ads, and vertical event recaps created by KP Visuals.
        </p>
      </motion.div>

      <motion.div
        style={{ scale, y }}
        className="relative rounded-2xl overflow-hidden glass-panel aspect-[16/9] will-change-transform"
      >
        <button
          type="button"
          onClick={onWatchShowreel}
          data-cursor="Play"
          aria-label="Open fullscreen 2026 showreel"
          className="relative w-full h-full block group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <video
            ref={(el) => {
              if (el) {
                el.defaultMuted = true;
                el.muted = true;
              }
            }}
            src={MEDIA.shikariVideo}
            poster={MEDIA.shikariPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-contain bg-[#050506]"
          />

          {/* Scroll-linked Specular Glass Glare Sweep */}
          <motion.div
            aria-hidden="true"
            style={{ x: sheenX }}
            className="absolute inset-0 w-1/3 pointer-events-none bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/85 via-transparent to-[#050506]/25 pointer-events-none" />

          {/* Frosted Glass Play Trigger */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-3.5 px-7 py-4 rounded-full bg-white/12 backdrop-blur-xl border border-white/30 text-white transition-all duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-[#050506] shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
              <Play className="w-5 h-5 fill-current" />
              <span className="font-display text-base font-semibold tracking-tight whitespace-nowrap">
                Open Full Showreel
              </span>
            </div>
          </div>

          <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-mono tabular-nums text-white/80 pointer-events-none">
            <span>KP Visuals · Reel 2026</span>
            <span>4 Chapters · Audio Enabled</span>
          </div>
        </button>
      </motion.div>
    </section>
  );
}
