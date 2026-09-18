import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export const PhilosophySection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="bg-black py-28 md:py-40 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl text-white tracking-tight mb-16 md:mb-24 font-bold leading-tight"
        >
          Finance shouldn't stop at telling you what happened.{' '}
          <br className="hidden md:inline" />
          <em className="font-serif-instrument italic text-white/40 font-normal">
            It should tell you what to do next.
          </em>
        </motion.h2>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Video */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-3xl overflow-hidden aspect-[4/3] w-full bg-zinc-900"
          >
            <video
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right Text Blocks */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <div>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-4 font-mono">Product Philosophy</p>
              <p className="text-white/80 text-base md:text-xl leading-relaxed font-sans font-semibold">
                Most financial platforms are built around reports. Ours is built around decisions.
              </p>
            </div>

            <div className="w-full h-px bg-white/10" />

            <div>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-4 font-mono">The Action Progression</p>
              <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-mono text-accent font-semibold pt-2">
                <span>Data</span>
                <span>→</span>
                <span>Context</span>
                <span>→</span>
                <span>Insight</span>
                <span>→</span>
                <span>Action</span>
                <span>→</span>
                <span>Impact</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
