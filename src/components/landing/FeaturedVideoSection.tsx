import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const FeaturedVideoSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const navigate = useNavigate();

  return (
    <section className="bg-black pt-6 md:pt-10 pb-20 md:pb-32 px-6 overflow-hidden">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.9 }}
          className="relative rounded-3xl overflow-hidden aspect-video w-full bg-zinc-900"
        >
          <video
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Bottom Overlay Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6 z-10">
            <div className="liquid-glass rounded-2xl p-6 md:p-8 max-w-xl">
              <p className="text-white/50 text-xs tracking-widest uppercase mb-2 font-mono">YOUR FINANCIAL TWIN</p>
              <h3 className="text-white font-bold text-xl md:text-2xl mb-3 tracking-tight">
                One living model of your entire financial life.
              </h3>
              <p className="text-white/70 text-xs md:text-sm leading-relaxed mb-4">
                Income, spending, assets, loans, investments, subscriptions, taxes, documents and goals stop existing as isolated records. They become one connected financial system.
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-accent/80">
                <span>Income</span>
                <span>→</span>
                <span>Cash Flow</span>
                <span>→</span>
                <span>Commitments</span>
                <span>→</span>
                <span>Investments</span>
                <span>→</span>
                <span>Goals</span>
                <span>→</span>
                <span>Future</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/signup')}
              className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium cursor-pointer self-start md:self-auto"
            >
              Explore Financial Twin
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
