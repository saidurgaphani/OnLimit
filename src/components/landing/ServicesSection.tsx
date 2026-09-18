import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ServicesSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const navigate = useNavigate();
  const [activeMode, setActiveMode] = useState<'personal' | 'business'>('personal');

  const personalModules = [
    'Expenses',
    'Savings',
    'Investments',
    'Goals',
    'Subscriptions',
    'Tax',
    'Financial Decisions',
  ];

  const businessModules = [
    'Revenue',
    'Expenses',
    'Cash Flow',
    'Invoices',
    'Vendors',
    'Tax',
    'Risk',
    'Forecasting',
  ];

  const services = [
    {
      tag: 'CASH FLOW',
      title: 'Expense Intelligence',
      description: 'Track patterns, merchants, categories and spending behavior in real time.',
    },
    {
      tag: 'PREDICTIVE',
      title: 'Smart Budgeting',
      description: 'Adaptive budgets that predict overspending before it actually happens.',
    },
    {
      tag: 'WEALTH',
      title: 'Investment Intelligence',
      description: 'Portfolio health, asset diversification and goal-linked investments.',
    },
    {
      tag: 'MILESTONES',
      title: 'Goal Planning',
      description: 'Turn goals into timelines, monthly targets and actionable execution plans.',
    },
    {
      tag: 'RECURRING',
      title: 'Subscription Intelligence',
      description: 'Track recurring payments and detect unnecessary spending automatically.',
    },
    {
      tag: 'COMPLIANCE',
      title: 'Tax Intelligence',
      description: 'Understand tax exposure, document readiness and optimization opportunities.',
    },
    {
      tag: 'DOCUMENT RAG',
      title: 'Document Intelligence',
      description: 'Convert statements, invoices and financial documents into structured insights.',
    },
    {
      tag: 'SECURITY',
      title: 'Fraud & Risk',
      description: 'Detect abnormal transactions, duplicate charges and suspicious financial behavior.',
    },
  ];

  return (
    <section ref={ref} className="bg-black py-28 md:py-40 px-6 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
        >
          <div>
            <span className="text-white/40 text-xs font-mono uppercase tracking-widest block mb-2">
              FINANCIAL COVERAGE
            </span>
            <h2 className="text-4xl md:text-6xl text-white tracking-tight font-sans font-bold">
              Everything financial.{' '}
              <em className="font-serif-instrument italic text-white/50 font-normal">Finally connected.</em>
            </h2>
          </div>

          <span className="text-white/40 text-xs font-mono hidden md:inline">08 Core Intelligence Services</span>
        </motion.div>

        {/* Section 12: Personal + Business Dual Mode Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="liquid-glass rounded-3xl p-6 md:p-8 mb-12 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-1">DUAL MODE WORKSPACE</p>
            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              One financial intelligence layer.{' '}
              <em className="font-serif-instrument italic text-white/50 font-normal">Two ways to work.</em>
            </h3>
            <p className="text-white/70 text-xs md:text-sm mt-2">
              {activeMode === 'personal' ? 'Understand your money.' : 'Understand your business.'}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {(activeMode === 'personal' ? personalModules : businessModules).map((item, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-white/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Switcher Toggle */}
          <div className="liquid-glass rounded-full p-1.5 flex items-center gap-2 shrink-0 self-start md:self-auto">
            <button
              onClick={() => setActiveMode('personal')}
              className={`px-5 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
                activeMode === 'personal'
                  ? 'bg-white text-black font-semibold shadow-lg'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Personal
            </button>
            <button
              onClick={() => setActiveMode('business')}
              className={`px-5 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
                activeMode === 'business'
                  ? 'bg-white text-black font-semibold shadow-lg'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Business
            </button>
          </div>
        </motion.div>

        {/* Feature Video Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onClick={() => navigate('/signup')}
            className="liquid-glass rounded-3xl overflow-hidden group cursor-pointer border border-white/10"
          >
            <div className="aspect-video relative overflow-hidden bg-zinc-900">
              <video
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="uppercase tracking-widest text-white/40 text-xs font-mono">AUTOMATED INSIGHT</span>
                <div className="liquid-glass rounded-full p-2 flex items-center justify-center text-white group-hover:bg-white/10 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-white text-xl md:text-2xl mb-2 tracking-tight font-semibold">Continuous Financial Intelligence</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Connect your accounts and let intelligent model algorithms organize transactions, detect patterns, and guide your daily financial decisions.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onClick={() => navigate('/signup')}
            className="liquid-glass rounded-3xl overflow-hidden group cursor-pointer border border-white/10"
          >
            <div className="aspect-video relative overflow-hidden bg-zinc-900">
              <video
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="uppercase tracking-widest text-white/40 text-xs font-mono">PROACTIVE SIMULATION</span>
                <div className="liquid-glass rounded-full p-2 flex items-center justify-center text-white group-hover:bg-white/10 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-white text-xl md:text-2xl mb-2 tracking-tight font-semibold">Scenario Decision Engine</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Test future spending decisions against your financial model to see immediate impact on your savings rate, goal deadlines, and overall risk.
              </p>
            </div>
          </motion.div>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
              onClick={() => navigate('/signup')}
              className="liquid-glass rounded-3xl p-6 flex flex-col justify-between hover:bg-white/[0.03] border border-white/10 transition-all group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="uppercase tracking-widest text-accent text-[10px] font-mono font-semibold">
                    {item.tag}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-white text-lg font-bold mb-2 tracking-tight group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
