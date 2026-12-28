import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { DISCIPLINES, TESTIMONIALS } from '../data/studioData';
import { MediaImage } from './MediaImage';

interface CraftAndProcessProps {
  onOpenBooking: () => void;
}

export function CraftAndProcess({ onOpenBooking }: CraftAndProcessProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [muted, setMuted] = useState(true);
  const activeDiscipline = DISCIPLINES[activeIndex];

  return (
    <section
      id="process"
      className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
      >
        <div>
          <p className="text-sm text-white/55 mb-2">Disciplines &amp; Process</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Built for directors, agencies, and launch teams.
          </h2>
        </div>
        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-white/75 transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap py-2 group"
        >
          <span className="border-b border-white/35 group-hover:border-white transition-colors pb-0.5">
            Discuss your timeline
          </span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </motion.div>

      {/* Interactive Stacked Index + Synchronized Visual Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
          {DISCIPLINES.map((item, idx) => {
            const isOpen = idx === activeIndex;
            return (
              <div key={item.number} className="py-6">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-baseline justify-between gap-6 text-left cursor-pointer group"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-sm tabular-nums transition-colors ${
                        isOpen ? 'text-white' : 'text-white/35 group-hover:text-white/65'
                      }`}
                    >
                      {item.number}.
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-3xl font-semibold tracking-tight transition-all duration-300 ${
                        isOpen ? 'text-white translate-x-1' : 'text-white/45 group-hover:text-white/80'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-xs font-mono text-white/50 whitespace-nowrap shrink-0">
                    {item.turnaround}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pl-0 sm:pl-10 space-y-4">
                        <p className="text-sm sm:text-[15px] text-white/65 leading-relaxed max-w-[54ch]">
                          {item.summary}
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-white/85">
                          {item.details.map((detail, i) => (
                            <span key={detail} className="inline-flex items-center gap-4">
                              <span>{detail}</span>
                              {i < item.details.length - 1 && (
                                <span aria-hidden="true" className="text-white/25">·</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Synchronized Visual Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-28"
        >
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden glass-panel glass-sheen">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDiscipline.number}
                initial={{ opacity: 0.2, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                {activeDiscipline.previewVideo ? (
                  <video
                    key={activeDiscipline.previewVideo}
                    ref={(el) => {
                      if (el) {
                        el.defaultMuted = muted;
                        el.muted = muted;
                      }
                    }}
                    src={activeDiscipline.previewVideo}
                    poster={activeDiscipline.previewImage}
                    autoPlay
                    muted={muted}
                    loop
                    playsInline
                    preload="auto"
                    aria-label={activeDiscipline.previewAlt}
                    className={`w-full h-full ${
                      activeDiscipline.portraitVideo ? 'object-contain bg-[#050506]' : 'object-cover'
                    }`}
                  />
                ) : (
                  <MediaImage
                    src={activeDiscipline.previewImage}
                    alt={activeDiscipline.previewAlt}
                    fallbackLabel={activeDiscipline.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/85 via-transparent to-transparent pointer-events-none" />
            {activeDiscipline.previewVideo && (
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute motion graphic video' : 'Mute motion graphic video'}
                className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 h-8 px-3 rounded-md glass-chip-control text-[11px] font-medium text-white hover:bg-white hover:text-[#050506] transition-colors cursor-pointer"
              >
                {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{muted ? 'Unmute' : 'Sound On'}</span>
              </button>
            )}
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/85 pointer-events-none">
              <span>{activeDiscipline.frameLabel}</span>
              <span>{activeDiscipline.turnaround}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Adjacent Client Proof / Testimonials */}
      <div className="mt-20 pt-14 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {TESTIMONIALS.map((item, idx) => (
          <motion.figure
            key={item.author}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-6 p-7 rounded-2xl glass-panel-subtle glass-sheen"
          >
            <blockquote className="font-display text-xl sm:text-2xl font-medium text-white leading-[1.35] tracking-tight">
              “{item.quote}”
            </blockquote>
            <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm border-t border-white/10 pt-4">
              <div>
                <span className="font-medium text-white">{item.author}</span>
                <span className="text-white/50"> · {item.role}, {item.company}</span>
              </div>
              <span className="text-xs text-white/80 font-mono">
                {item.outcome}
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Conversion Banner */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="mt-20 rounded-2xl glass-panel glass-sheen p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8"
      >
        <div>
          <p className="text-sm text-white/55 mb-2">Now booking Q1 &amp; Q2 2027</p>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight max-w-[18ch]">
            Have raw footage ready for a sharper cut?
          </h3>
        </div>
        <button
          type="button"
          onClick={onOpenBooking}
          data-cursor="Start"
          className="inline-flex items-center justify-center h-13 px-8 rounded-md bg-white hover:bg-white/85 text-[#050506] text-sm font-semibold transition-all duration-300 hover:scale-[1.02] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Schedule Discovery Call
        </button>
      </motion.div>
    </section>
  );
}
