import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export const ParallaxShowcaseSection: React.FC = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const speed1 = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const speed2 = useTransform(scrollYProgress, [0, 1], [-120, 120]);

  const showcases = [
    {
      num: '/001',
      title: 'Your financial day starts here.',
      subtitle: 'Daily Financial Pulse',
      desc: 'Financial Health — 82 | 3 actions need attention | ₹4,250 potential improvement | Credit Card due tomorrow | Emergency Fund +4%',
      badge: 'MISSION CONTROL',
    },
    {
      num: '/002',
      title: 'Ask the question before spending the money.',
      subtitle: 'Decision Projection Engine',
      desc: 'Can I buy a ₹1,00,000 laptop? → Affordability: 74/100 | Emergency Fund: 5.2 → 3.4 months | Bike Goal: delayed 2 months | Risk: Low → Moderate | Recommendation: Wait 45 days.',
      badge: 'WHAT-IF SIMULATOR',
    },
    {
      num: '/003',
      title: 'See where every rupee moves.',
      subtitle: 'Visual Cash Flow Architecture',
      desc: '₹85K Income → ₹32K Living → ₹18K Goals → ₹15K Investments → ₹12K Commitments → ₹8K Buffer. Your finances become easier to understand when you can actually see the flow.',
      badge: 'MONEY MAP',
    },
    {
      num: '/004',
      title: 'Your money has opportunities. Find them.',
      subtitle: 'Optimization & Savings Engine',
      desc: '₹1,675/mo Unused Subscription | ₹2,200/mo Delivery Spend | ₹5,000 Idle Cash | ₹18,400 High-interest debt opportunity | Potential annual improvement: ₹64,500.',
      badge: 'OPPORTUNITY CENTER',
    },
  ];

  return (
    <section ref={containerRef} className="bg-black py-28 md:py-40 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-2">Signature Experiences</p>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
              Product <em className="font-serif-instrument italic text-white/50 font-normal">Showcase</em>
            </h2>
          </div>
          <span className="text-white/40 text-xs font-mono">04 Core Experiences</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {showcases.map((s, i) => (
            <motion.div
              key={s.num}
              onClick={() => navigate('/signup')}
              className="liquid-glass rounded-3xl p-8 relative overflow-hidden group cursor-pointer border border-white/10 hover:border-accent/40 transition-all duration-300 flex flex-col justify-between min-h-[320px]"
            >
              {/* Parallax Background Number */}
              <motion.span
                style={{ y: i % 2 === 0 ? speed1 : speed2 }}
                className="absolute top-4 right-6 font-serif-instrument text-7xl md:text-8xl italic text-white/[0.06] font-bold pointer-events-none select-none"
              >
                {s.num}
              </motion.span>

              {/* Top Header */}
              <div className="relative z-10 flex items-center justify-between mb-8">
                <span className="px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/10 text-accent border border-white/20">
                  {s.badge}
                </span>
                <div className="liquid-glass rounded-full p-2.5 text-white group-hover:bg-white group-hover:text-black transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Body */}
              <div className="relative z-10">
                <span className="text-xs font-mono text-text-muted block mb-1">{s.subtitle}</span>
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-accent transition-colors">
                  {s.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
