import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const ParallaxServicesSection: React.FC = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const arrowOffset1 = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const arrowOffset2 = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const services = [
    { title: '/Financial Health Scoring', subtitle: 'Real-time liquidity, debt, and savings stability', speed: arrowOffset1 },
    { title: '/Cash Flow Intelligence', subtitle: 'Predicts upcoming income, bills, and cash availability', speed: arrowOffset2 },
    { title: '/Expense Pattern Detection', subtitle: 'Categorizes spending and identifies behavior anomalies', speed: arrowOffset1 },
    { title: '/Financial Forecasting', subtitle: 'Multi-month cash runway and net worth projections', speed: arrowOffset2 },
    { title: '/Decision Simulation', subtitle: 'Test big purchases, loans, or lifestyle changes beforehand', speed: arrowOffset1 },
    { title: '/Goal Impact Analysis', subtitle: 'Calculates how decisions delay or accelerate milestone targets', speed: arrowOffset2 },
    { title: '/Portfolio Intelligence', subtitle: 'Wealth distribution, asset allocation, and risk exposure', speed: arrowOffset1 },
    { title: '/Subscription Detection', subtitle: 'Uncovers recurring charges, price hikes, and forgotten trials', speed: arrowOffset2 },
    { title: '/Document Understanding', subtitle: 'RAG AI reads bank statements, invoices, and Form 16 PDFs', speed: arrowOffset1 },
    { title: '/Tax Planning', subtitle: 'Real-time tax liability tracking, deductions, and readiness', speed: arrowOffset2 },
    { title: '/Anomaly Detection', subtitle: 'Instant alerts for unexpected charges and budget overruns', speed: arrowOffset1 },
    { title: '/Fraud Awareness', subtitle: 'Security surveillance on suspicious merchant transactions', speed: arrowOffset2 },
    { title: '/Financial Timeline', subtitle: 'Unified past, present, and predicted future transaction history', speed: arrowOffset1 },
    { title: '/Opportunity Discovery', subtitle: 'Identifies idle cash, high-interest debt, and savings', speed: arrowOffset2 },
    { title: '/Financial Copilot', subtitle: 'Context-aware AI assistant answering natural language money questions', speed: arrowOffset1 },
    { title: '/Personal + Business Intelligence', subtitle: 'Unified dual-mode workspace for individuals and companies', speed: arrowOffset2 },
  ];

  return (
    <section ref={containerRef} className="bg-black py-28 md:py-40 px-6 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-2">INTELLIGENCE CAPABILITIES</p>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Built to understand <em className="font-serif-instrument italic text-white/50 font-normal">more than transactions.</em>
          </h2>
        </div>

        <div className="divide-y divide-white/10">
          {services.map((item, idx) => (
            <motion.div
              key={idx}
              onClick={() => navigate('/signup')}
              className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 group cursor-pointer hover:px-4 transition-all duration-300 rounded-xl hover:bg-white/[0.02]"
            >
              <div className="flex items-center gap-6">
                <motion.span style={{ x: item.speed }} className="text-accent opacity-60 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" />
                </motion.span>
                <div>
                  <h3 className="text-xl md:text-3xl font-bold text-white tracking-tight group-hover:text-accent transition-colors font-sans">
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-xs mt-1 font-mono">{item.subtitle}</p>
                </div>
              </div>

              <span className="text-xs font-mono text-white/40 uppercase group-hover:text-white transition-colors">
                Explore Module →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
