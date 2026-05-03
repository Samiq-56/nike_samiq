'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { RefObject } from 'react';

interface Props {
  heroRef: RefObject<HTMLDivElement>;
}

const taglines = [
  { text: 'Engineered for Greatness', emoji: '👟' },
  { text: 'Innovation in Every Step', emoji: '⚡' },
  { text: 'Style Meets Performance', emoji: '✨' },
  { text: 'Built for the Future', emoji: '🚀' },
];

export default function Overlay({ heroRef }: Props) {
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  // Phase 1 — Main Catchphrase
  const opacity1 = useTransform(scrollYProgress, [0, 0.18, 0.22], [1, 1, 0]);
  const visibility1 = useTransform(opacity1, (v) => (v < 0.01 ? 'hidden' : 'visible'));

  // Phase 2 — Nike Air Headline
  const opacity2 = useTransform(scrollYProgress, [0.22, 0.3, 0.36, 0.4], [0, 1, 1, 0]);

  // Phase 3 — Innovation Block
  const opacity3 = useTransform(scrollYProgress, [0.4, 0.46, 0.5, 0.54], [0, 1, 1, 0]);

  // Phase 3.5 — Cycling taglines
  const tagline1Opacity = useTransform(scrollYProgress, [0.54, 0.57, 0.6, 0.62], [0, 1, 1, 0]);
  const tagline1X = useTransform(scrollYProgress, [0.54, 0.57], [-30, 0]);

  const tagline2Opacity = useTransform(scrollYProgress, [0.62, 0.65, 0.68, 0.7], [0, 1, 1, 0]);
  const tagline2X = useTransform(scrollYProgress, [0.62, 0.65], [-30, 0]);

  const tagline3Opacity = useTransform(scrollYProgress, [0.7, 0.73, 0.76, 0.78], [0, 1, 1, 0]);
  const tagline3X = useTransform(scrollYProgress, [0.7, 0.73], [-30, 0]);

  const tagline4Opacity = useTransform(scrollYProgress, [0.78, 0.81, 0.84, 0.86], [0, 1, 1, 0]);
  const tagline4X = useTransform(scrollYProgress, [0.78, 0.81], [-30, 0]);

  const taglineOpacities = [tagline1Opacity, tagline2Opacity, tagline3Opacity, tagline4Opacity];
  const taglineXs = [tagline1X, tagline2X, tagline3X, tagline4X];

  // Phase 4 — Final CTA
  const opacity4 = useTransform(scrollYProgress, [0.86, 0.92, 1.0], [0, 1, 1]);

  const phaseClass =
    'absolute inset-0 flex flex-col justify-end items-start text-left pl-8 md:pl-16 lg:pl-24 pr-8 pb-[15vh] pointer-events-none';

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* Phase 1 */}
        <motion.div
          style={{
            opacity: opacity1,
            visibility: visibility1,
            willChange: 'opacity, visibility',
          }}
          className="absolute inset-0 flex flex-col justify-end items-start text-left pl-8 md:pl-16 lg:pl-24 pr-8 pb-[15vh] pointer-events-none"
        >
          <h1
            className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter select-none uppercase text-[#F5ECD7] font-bebas"
            style={{ lineHeight: 0.9 }}
          >
            Just <br /> Do It.
          </h1>
        </motion.div>

        {/* Phase 2 */}
        <motion.div
          style={{ opacity: opacity2, willChange: 'opacity' }}
          className={phaseClass}
        >
          <div className="max-w-[800px]">
            <p className="text-sm md:text-base text-[#7A6A58] mb-4 font-bold uppercase tracking-[0.3em] font-bebas">
              Next Generation Performance
            </p>
            <h2
              className="text-5xl md:text-7xl lg:text-9xl text-[#F5ECD7] font-black uppercase italic tracking-tighter mb-6 font-bebas"
              style={{ lineHeight: 0.85 }}
            >
              Win On <br /> <span className="text-[#D4873A]">Air.</span>
            </h2>
          </div>
        </motion.div>

        {/* Phase 3 */}
        <motion.div
          style={{ opacity: opacity3, willChange: 'opacity' }}
          className={phaseClass}
        >
          <h2
            className="text-4xl md:text-6xl lg:text-8xl text-[#F5ECD7] font-black uppercase italic tracking-tighter max-w-[900px] font-bebas"
            style={{ lineHeight: 0.9 }}
          >
            {`Innovation &\nHeritage.`}
          </h2>
        </motion.div>

        {/* Phase 3.5 */}
        {taglines.map((tag, i) => (
          <motion.div
            key={i}
            style={{
              opacity: taglineOpacities[i],
              x: taglineXs[i],
              willChange: 'opacity, transform',
            }}
            className={phaseClass}
          >
            <h3
              className="text-3xl md:text-5xl lg:text-7xl text-[#F5ECD7] font-black uppercase italic tracking-tighter max-w-[800px] font-bebas"
              style={{ lineHeight: 1 }}
            >
              <span className="text-[#D4873A]">//</span> {tag.text}
            </h3>
          </motion.div>
        ))}

        {/* Phase 4 */}
        <motion.div
          style={{ opacity: opacity4, willChange: 'opacity' }}
          className={phaseClass}
        >
          <h2
            className="text-3xl md:text-5xl lg:text-8xl text-[#F5ECD7] font-black uppercase italic tracking-tighter max-w-[800px] mb-8 font-bebas"
            style={{ lineHeight: 0.9 }}
          >
            Take The <br />
            <span className="text-[#D4873A]">Lead.</span>
          </h2>
          <button className="pointer-events-auto bg-[#D4873A] text-[#0D0A08] px-8 py-4 rounded-sm font-bold uppercase text-sm tracking-widest hover:bg-[#F0C060] transition-colors font-bebas text-xl">
            Shop Collection
          </button>
        </motion.div>

      </div>
    </div>
  );
}
