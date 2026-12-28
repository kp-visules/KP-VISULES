import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal, RotateCcw } from 'lucide-react';
import { MEDIA, LUT_PRESETS } from '../data/studioData';
import { MediaImage } from './MediaImage';

export function ColorGradeLab() {
  const [splitPct, setSplitPct] = useState(52);
  const [activeLutId, setActiveLutId] = useState(LUT_PRESETS[0].id);
  const [exposure, setExposure] = useState(100);
  const [contrastBoost, setContrastBoost] = useState(100);
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeLut = LUT_PRESETS.find((l) => l.id === activeLutId) ?? LUT_PRESETS[0];

  const updateSplit = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setSplitPct(pct);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplit(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateSplit(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  const handleReset = () => {
    setSplitPct(52);
    setActiveLutId(LUT_PRESETS[0].id);
    setExposure(100);
    setContrastBoost(100);
  };

  const gradedFilter = [
    `contrast(${(activeLut.contrast * (contrastBoost / 100)).toFixed(2)})`,
    `saturate(${activeLut.saturate.toFixed(2)})`,
    `brightness(${(activeLut.brightness * (exposure / 100)).toFixed(2)})`,
    `sepia(${activeLut.sepia.toFixed(2)})`,
    `hue-rotate(${activeLut.hueRotate}deg)`,
  ].join(' ');

  return (
    <section
      id="craft"
      className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
      >
        <div>
          <p className="text-sm text-white/55 mb-2">Interactive Finishing Lab</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Drag to compare raw log and master grade.
          </h2>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 self-start lg:self-auto text-sm text-white/65 hover:text-white transition-colors cursor-pointer py-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Look
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 flex flex-col">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            data-cursor="Drag"
            role="slider"
            aria-label="Color grading comparison slider"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(splitPct)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(96, p + 4));
              if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(4, p - 4));
            }}
            className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden glass-panel cursor-ew-resize select-none touch-none"
          >
            <div className="absolute inset-0">
              <MediaImage
                src={MEDIA.shikariGradeStill}
                alt="Shikari frame after KP Visuals master color grade"
                fallbackLabel="Master Grade"
                className="w-full h-full object-cover transition-[filter] duration-300"
                style={{ filter: gradedFilter }}
              />
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{ background: activeLut.tintOverlay, mixBlendMode: 'soft-light' }}
              />
            </div>

            <div
              className="absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
            >
              <MediaImage
                src={MEDIA.shikariGradeStill}
                alt="Shikari frame in flat camera log look before grading"
                fallbackLabel="Raw LogC3"
                className="w-full h-full object-cover"
                style={{ filter: 'contrast(0.66) saturate(0.32) brightness(1.14)' }}
              />
            </div>

            <div className="absolute top-4 left-4 text-xs font-mono text-white bg-black/50 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md">
              LogC3 Flat
            </div>
            <div className="absolute top-4 right-4 text-xs font-mono text-white bg-black/50 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-md">
              {activeLut.name}
            </div>

            <div
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_16px_rgba(255,255,255,0.65)] pointer-events-none"
              style={{ left: `${splitPct}%`, transform: 'translateX(-1px)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#050506] flex items-center justify-center shadow-2xl">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs font-mono tabular-nums text-white/55">
            <span>Frame: Shikari — Lyrical Edit</span>
            <span>Wipe {Math.round(splitPct)}% / {100 - Math.round(splitPct)}%</span>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between glass-panel rounded-2xl p-6">
          <div>
            <p className="text-xs font-medium text-white/55 mb-4">
              Select Show Print LUT
            </p>
            <div className="space-y-2">
              {LUT_PRESETS.map((lut) => {
                const isActive = lut.id === activeLutId;
                return (
                  <button
                    key={lut.id}
                    type="button"
                    onClick={() => setActiveLutId(lut.id)}
                    className={`relative w-full text-left p-3.5 rounded-lg transition-colors cursor-pointer ${
                      isActive ? 'text-white' : 'text-white/60 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeLutBackground"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-white/12 border border-white/40 backdrop-blur-md"
                      />
                    )}
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold">{lut.name}</span>
                        <span className="font-mono text-[11px] text-white/55">{lut.temperature}</span>
                      </div>
                      <p className="mt-1 text-xs text-white/55 leading-relaxed">
                        {lut.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/10 space-y-5">
            <label className="block">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="text-white/60">Exposure Trim</span>
                <span className="font-mono tabular-nums text-white">
                  {((exposure - 100) / 20).toFixed(2)} EV
                </span>
              </div>
              <input
                type="range"
                min={78}
                max={122}
                value={exposure}
                onChange={(e) => setExposure(Number(e.target.value))}
                className="w-full mono-slider"
              />
            </label>

            <label className="block">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="text-white/60">Print Contrast</span>
                <span className="font-mono tabular-nums text-white">
                  {contrastBoost}%
                </span>
              </div>
              <input
                type="range"
                min={80}
                max={125}
                value={contrastBoost}
                onChange={(e) => setContrastBoost(Number(e.target.value))}
                className="w-full mono-slider"
              />
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
