import { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from 'framer-motion';

const PHRASES = [
  'Film Editing',
  'Kinetic Motion Design',
  'Color Grading',
  'Title Sequences',
  'Sonic Architecture',
  'Commercial Finishing',
];

function wrap(min: number, max: number, v: number): number {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

export function VelocityMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });

  const velocityFactor = useTransform(smoothVelocity, [-1800, 0, 1800], [-3.2, 0, 3.2], {
    clamp: true,
  });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [5, 0, -5], {
    clamp: true,
  });

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionRef.current * -3.2 * (delta / 1000);
    const vf = velocityFactor.get();

    if (vf < 0) {
      directionRef.current = -1;
    } else if (vf > 0) {
      directionRef.current = 1;
    }

    moveBy += directionRef.current * Math.abs(vf) * moveBy;
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <div
      aria-label="Studio capabilities ribbon"
      className="relative py-6 border-y border-white/12 bg-white/[0.03] backdrop-blur-xl overflow-hidden select-none"
    >
      <motion.div
        style={{ x, skewX }}
        className="flex whitespace-nowrap will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {PHRASES.map((phrase) => (
              <span
                key={`${dup}-${phrase}`}
                className="flex items-center font-display text-lg sm:text-xl font-medium text-white/85 tracking-tight"
              >
                <span className="px-7 sm:px-10">{phrase}</span>
                <span aria-hidden="true" className="text-white/40 text-sm">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
