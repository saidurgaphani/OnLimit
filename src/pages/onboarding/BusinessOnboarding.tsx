import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const BusinessOnboarding: React.FC = () => {
  const navigate = useNavigate();
  const { completeBusinessOnboarding } = useAuth();

  const [businessName, setBusinessName] = useState('OnLimit Inc.');
  const [industry, setIndustry] = useState('SaaS & Tech');
  const [businessSize, setBusinessSize] = useState('Small (10-50 employees)');
  const [financialYear, setFinancialYear] = useState('April - March');
  const [currency, setCurrency] = useState('₹');
  const [monthlyRevenue, setMonthlyRevenue] = useState(4280000);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([
    'Cash Flow',
    'Expense Control',
    'Invoice Management',
  ]);

  const priorityOptions = [
    'Cash Flow',
    'Expense Control',
    'Profitability',
    'Invoice Management',
    'Budgeting',
    'Tax Planning',
    'Fraud/Risk',
    'Financial Reporting',
  ];

  const togglePriority = (p: string) => {
    setSelectedPriorities((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completeBusinessOnboarding(
      {
        businessName,
        industry,
        businessSize,
        financialYear,
        monthlyRevenue,
        priorities: selectedPriorities,
      },
      currency
    );
    navigate('/business/overview');
  };

  return (
    <div className="min-h-dvh bg-black text-white flex flex-col justify-between p-6 sm:p-10 relative overflow-hidden selection:bg-white selection:text-black">
      {/* Ambient Glow Overlay */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden"
      >
        <div className="bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,255,255,0.08)_0,transparent_100%)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[50rem] w-[50rem] rounded-full" />
      </div>

      {/* Main Glass Form Container */}
      <div className="max-w-xl w-full mx-auto my-auto liquid-glass p-8 sm:p-10 border border-white/10 rounded-3xl z-20 shadow-2xl backdrop-blur-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Step 2 of 2 — Business Calibration</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-serif-instrument">
            Configure Your Business Workspace
          </h2>
          <p className="text-xs text-white/60 mt-1">
            Set up corporate cash flow parameters and operational tracking
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-[11px] font-mono text-white/50 uppercase block mb-1.5">Business / Company Name</label>
            <input
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30 h-11"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-mono text-white/50 uppercase block mb-1.5">Industry</label>
              <input
                type="text"
                required
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30 h-11"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono text-white/50 uppercase block mb-1.5">Business Size</label>
              <select
                value={businessSize}
                onChange={(e) => setBusinessSize(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30 h-11"
              >
                <option value="Solo / Freelancer">Solo / Freelancer</option>
                <option value="Micro (<10 employees)">Micro (&lt;10 employees)</option>
                <option value="Small (10-50 employees)">Small (10-50 employees)</option>
                <option value="Medium (50-250 employees)">Medium (50-250 employees)</option>
                <option value="Enterprise (250+ employees)">Enterprise (250+ employees)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-mono text-white/50 uppercase block mb-1.5">Preferred Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30 h-11"
              >
                <option value="₹">₹ (INR)</option>
                <option value="$">$ (USD)</option>
                <option value="€">€ (EUR)</option>
                <option value="£">£ (GBP)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono text-white/50 uppercase block mb-1.5">Approx Monthly Revenue</label>
              <input
                type="number"
                required
                value={monthlyRevenue}
                onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-xs bg-zinc-900/80 border border-white/10 rounded-xl text-white font-mono focus:outline-none focus:border-white/30 h-11"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono text-white/50 uppercase block mb-2">Main Financial Priorities</label>
            <div className="flex flex-wrap gap-2">
              {priorityOptions.map((p) => {
                const active = selectedPriorities.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => togglePriority(p)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-white text-black border-white shadow-md'
                        : 'bg-white/[0.04] border-white/10 text-white/60 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    <span>{p}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-white text-black font-semibold hover:bg-white/90 rounded-2xl text-sm py-4 transition-all shadow-xl cursor-pointer flex items-center justify-center gap-2 mt-4"
          >
            <span>Enter Business Overview Suite</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Footer */}
      <div className="text-center z-20">
        <p className="text-white/40 text-[11px] font-mono">
          OnLimit Intelligence Platform © 2026
        </p>
      </div>
    </div>
  );
};
