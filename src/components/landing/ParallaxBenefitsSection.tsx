import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const ParallaxBenefitsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const numY1 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const numY2 = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  const benefits = [
    {
      num: '/01',
      title: 'Financial Command Center',
      tagline: 'Know what needs your attention today.',
      text: 'Bills, unusual activity, opportunities, goals and financial health—prioritized into one clear view.',
    },
    {
      num: '/02',
      title: 'Financial Digital Twin',
      tagline: 'Understand how everything is connected.',
      text: 'Income, assets, expenses, debt, investments and goals form one continuously evolving financial model.',
    },
    {
      num: '/03',
      title: 'What-If Simulator',
      tagline: 'See the impact before making the decision.',
      text: 'Buying a car? Taking a loan? Moving cities? Investing more? Simulate the ripple effect before committing.',
    },
    {
      num: '/04',
      title: 'Opportunity Engine',
      tagline: "Find money you're leaving behind.",
      text: 'Discover unnecessary spending, idle cash, unused subscriptions and opportunities to save or optimize.',
    },
    {
      num: '/05',
      title: 'Financial Timeline',
      tagline: 'See yesterday, today and what comes next.',
      text: 'Transactions, upcoming commitments, predicted balances and financial milestones in one continuous timeline.',
    },
    {
      num: '/06',
      title: 'Risk Intelligence',
      tagline: "Know when something doesn't look right.",
      text: 'Detect unusual spending, duplicate transactions, suspicious activity and financial risks before they become bigger problems.',
    },
  ];

  return (
    <section ref={containerRef} className="bg-black py-28 md:py-40 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-2">Platform Intelligence</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Six Core <em className="font-serif-instrument italic text-white/50 font-normal">Intelligence Layers</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <div
              key={b.num}
              className="liquid-glass rounded-3xl p-8 flex flex-col justify-between hover:bg-white/[0.03] transition-all group"
            >
              <div className="flex items-center justify-between mb-6">
                <motion.span
                  style={{ y: i % 2 === 0 ? numY1 : numY2 }}
                  className="font-serif-instrument text-4xl md:text-5xl italic text-accent opacity-80 group-hover:opacity-100 transition-opacity"
                >
                  {b.num}
                </motion.span>
                <span className="w-2 h-2 rounded-full bg-primary" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{b.title}</h3>
                <p className="text-white/80 text-xs font-medium mb-2">{b.tagline}</p>
                <p className="text-white/60 text-xs leading-relaxed">{b.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
