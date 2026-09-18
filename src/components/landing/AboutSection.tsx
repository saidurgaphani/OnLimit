import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export const AboutSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="bg-black pt-32 md:pt-44 pb-10 md:pb-14 px-6 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-white/40 text-sm tracking-widest uppercase mb-6 font-mono"
        >
          THE PROBLEM
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] tracking-tight font-sans max-w-5xl mx-auto font-bold mb-8"
        >
          Your financial life is connected.{' '}
          <br className="hidden md:inline" />
          <em className="font-serif-instrument italic text-white/60 font-normal">
            Your financial tools aren't.
          </em>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <p className="text-white/70 text-base md:text-xl leading-relaxed font-sans">
            Banking lives in one app. Investments in another. Budgets somewhere else. Tax documents in folders. Goals in spreadsheets. Financial decisions are often made with incomplete information.
          </p>

          <p className="text-white/60 text-sm md:text-base leading-relaxed font-sans">
            We bring everything together into one financial intelligence layer that understands where you are, what is changing, and what you should do next.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            {['Connect', 'Understand', 'Decide', 'Act'].map((kw, i) => (
              <span
                key={i}
                className="px-4 py-1.5 rounded-full text-xs font-mono tracking-wider bg-white/5 border border-white/10 text-white/80"
              >
                {kw}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
