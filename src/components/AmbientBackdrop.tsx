import { motion, useScroll, useTransform } from 'framer-motion';

export function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();
  const orb1Y = useTransform(scrollYProgress, [0, 1], ['0vh', '28vh']);
  const orb2Y = useTransform(scrollYProgress, [0, 1], ['0vh', '-24vh']);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0px', '-90px']);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#050506]"
    >
      {/* Subtle Architectural Monochrome Glass Grid */}
      <motion.div
        style={{ y: gridY }}
        className="absolute -inset-y-24 inset-x-0 opacity-[0.045]"
      >
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '96px 96px',
          }}
        />
      </motion.div>

      {/* Soft Luminous White/Silver Glass Orbs Refracting Behind Cards */}
      <motion.div
        style={{ y: orb1Y }}
        className="absolute -top-40 -left-32 w-[48vw] h-[48vw] max-w-[680px] max-h-[680px] rounded-full orb-float-a will-change-transform"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.04) 42%, transparent 72%)',
            filter: 'blur(42px)',
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: orb2Y }}
        className="absolute top-[36%] -right-40 w-[52vw] h-[52vw] max-w-[740px] max-h-[740px] rounded-full orb-float-b will-change-transform"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.11) 0%, rgba(212,212,216,0.035) 45%, transparent 74%)',
            filter: 'blur(48px)',
          }}
        />
      </motion.div>

      <div
        className="absolute bottom-[-18%] left-[22%] w-[46vw] h-[46vw] max-w-[620px] max-h-[620px] rounded-full orb-float-a will-change-transform"
        style={{ animationDelay: '-9s' }}
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,0.09) 0%, transparent 70%)',
            filter: 'blur(52px)',
          }}
        />
      </div>

      {/* Fine Tactile Film Grain */}
      <div className="absolute inset-0 cinema-grain opacity-45" />
    </div>
  );
}
