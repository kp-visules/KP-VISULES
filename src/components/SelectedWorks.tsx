import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, X, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/studioData';
import { MediaImage } from './MediaImage';

const CATEGORIES: ProjectCategory[] = ['All', 'Lyrical', 'Motion Design', 'Commercial', 'Party'];

interface TiltCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  className?: string;
}

function TiltProjectCard({ project, onSelect, className = '' }: TiltCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4.5, -4.5]), { stiffness: 320, damping: 28 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 320, damping: 28 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
      className={className}
    >
      <motion.button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        data-cursor="Inspect"
        className="glass-panel glass-sheen group relative w-full h-full flex flex-col text-left rounded-2xl overflow-hidden hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#050506] ${
            project.featured
              ? 'aspect-[16/10]'
              : project.portraitVideo
              ? 'aspect-[4/5]'
              : 'aspect-[4/3]'
          }`}
        >
          {project.video ? (
            <video
              ref={(el) => {
                if (el) {
                  el.defaultMuted = true;
                  el.muted = true;
                }
              }}
              src={project.video}
              poster={project.image}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label={project.alt}
              className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                project.portraitVideo ? 'object-contain bg-[#050506]' : 'object-cover'
              }`}
            />
          ) : (
            <MediaImage
              src={project.image}
              alt={project.alt}
              fallbackLabel={project.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/85 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono tabular-nums text-white/90 pointer-events-none">
            <span>{project.index} · {project.duration}</span>
            <span>{project.video ? 'Motion Reel · ' : ''}{project.year}</span>
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <p className="text-xs text-white/55 mb-1.5">
              {project.client} · {project.category}
            </p>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight">
                {project.title}
              </h3>
              <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-white shrink-0 mt-1 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <p className="mt-2 text-sm text-white/60 leading-relaxed line-clamp-2">
              {project.summary}
            </p>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center gap-6 text-xs">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex items-baseline gap-1.5">
                <span className="font-mono tabular-nums text-white font-medium">{m.value}</span>
                <span className="text-white/50">{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

export function SelectedWorks() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalMuted, setModalMuted] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
      const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
      if (e.key === 'ArrowRight') {
        setSelectedProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft') {
        setSelectedProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProject]);

  const navigateModal = (dir: 1 | -1) => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    setSelectedProject(PROJECTS[(idx + dir + PROJECTS.length) % PROJECTS.length]);
  };

  return (
    <section
      id="works"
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
          <p className="text-sm text-white/55 mb-2">Selected Works</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-tight">
            Archive of films and motion systems.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 glass-panel-subtle rounded-lg"
        >
          {CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#050506]' : 'text-white/60 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeWorkFilter"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 bg-white rounded-md"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Dynamic Asymmetric Bento Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              className={
                activeCategory === 'All' && idx === 0
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'col-span-1'
              }
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Fullscreen Case-Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[80] bg-[#08080A]/94 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[1060px] glass-panel rounded-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
                <div className="text-xs text-white/60 flex items-center gap-2 font-mono tabular-nums">
                  <span>{selectedProject.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.year}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateModal(-1)}
                    aria-label="Previous project"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md glass-chip-control text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateModal(1)}
                    aria-label="Next project"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md glass-chip-control text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close case study"
                    className="w-9 h-9 inline-flex items-center justify-center rounded-md bg-white text-[#050506] hover:bg-zinc-200 transition-colors cursor-pointer ml-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto">
                <div className="relative aspect-[16/9] max-h-[460px] w-full bg-[#050506]">
                  {selectedProject.video ? (
                    <>
                      <video
                        key={selectedProject.video}
                        src={selectedProject.video}
                        poster={selectedProject.image}
                        controls
                        autoPlay
                        loop
                        muted={modalMuted}
                        playsInline
                        className="w-full h-full object-contain bg-[#050506]"
                      />
                      <button
                        type="button"
                        onClick={() => setModalMuted((m) => !m)}
                        aria-label={modalMuted ? 'Unmute video' : 'Mute video'}
                        className="absolute top-4 right-4 inline-flex items-center gap-1.5 h-9 px-3 rounded-md bg-black/60 backdrop-blur-md border border-white/20 text-xs text-white hover:bg-white hover:text-[#050506] transition-colors cursor-pointer"
                      >
                        {modalMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{modalMuted ? 'Unmute' : 'Sound On'}</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <MediaImage
                        src={selectedProject.image}
                        alt={selectedProject.alt}
                        fallbackLabel={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent" />
                    </>
                  )}
                </div>

                <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                  <div className="md:col-span-7 space-y-5">
                    <div>
                      <p className="text-xs text-white/60 mb-2">
                        {selectedProject.category} · {selectedProject.duration}
                      </p>
                      <h3
                        id="case-study-title"
                        className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
                      >
                        {selectedProject.title}
                      </h3>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-white/50 mb-1.5">The Brief</h4>
                      <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                        {selectedProject.challenge}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-white/50 mb-1.5">Editorial Approach</h4>
                      <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                        {selectedProject.craftNote}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-5 space-y-6 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                    <div>
                      <h4 className="text-xs font-medium text-white/50 mb-3">Specs</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedProject.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-display text-2xl font-semibold text-white tabular-nums">
                              {m.value}
                            </p>
                            <p className="text-xs text-white/55">{m.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-white/50 mb-2.5">Deliverables</h4>
                      <ul className="space-y-1.5 text-sm text-white/80">
                        {selectedProject.deliverables.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-medium text-white/50 mb-2.5">Credits</h4>
                      <div className="space-y-1.5 text-sm">
                        {selectedProject.credits.map((c) => (
                          <div key={c.role} className="flex justify-between gap-4">
                            <span className="text-white/50">{c.role}</span>
                            <span className="text-white">{c.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
