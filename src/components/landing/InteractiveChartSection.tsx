import React, { useState } from 'react';
import { Sparkles, DollarSign, Activity, TrendingUp } from 'lucide-react';
import { BklitBarChart } from '../ui/bklit-bar-chart';

export const InteractiveChartSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'personal' | 'business'>('personal');

  // Personal Monthly Data
  const personalData = [
    { month: 'Jan', income: 145000, expenses: 82000, savings: 63000 },
    { month: 'Feb', income: 145000, expenses: 78000, savings: 67000 },
    { month: 'Mar', income: 160000, expenses: 95000, savings: 65000 },
    { month: 'Apr', income: 145000, expenses: 71000, savings: 74000 },
    { month: 'May', income: 155000, expenses: 84000, savings: 71000 },
    { month: 'Jun', income: 170000, expenses: 89000, savings: 81000 },
  ];

  // Business Quarterly Data
  const businessData = [
    { month: 'Q1 2025', revenue: 4200000, opex: 2600000, netProfit: 1600000 },
    { month: 'Q2 2025', revenue: 4800000, opex: 2900000, netProfit: 1900000 },
    { month: 'Q3 2025', revenue: 5600000, opex: 3200000, netProfit: 2400000 },
    { month: 'Q4 2025', revenue: 6100000, opex: 3400000, netProfit: 2700000 },
    { month: 'Q1 2026', revenue: 6900000, opex: 3800000, netProfit: 3100000 },
    { month: 'Q2 2026', revenue: 7500000, opex: 4100000, netProfit: 3400000 },
  ];

  return (
    <section className="bg-black py-28 md:py-40 px-6 relative overflow-hidden border-t border-white/10 selection:bg-white selection:text-black">
      <div className="max-w-6xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-white mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FINANCIAL INTELLIGENCE</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
              See what happened.{' '}
              <em className="font-serif-instrument italic text-white/50 font-normal">Understand what happens next.</em>
            </h2>
            <p className="text-white/60 text-xs md:text-sm mt-2 max-w-xl">
              One connected financial intelligence model analyzing income, spending, savings, and decision impact in real time.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="liquid-glass rounded-full p-1.5 flex items-center gap-2 self-start md:self-auto border border-white/10">
            <button
              onClick={() => setActiveTab('personal')}
              className={`px-5 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
                activeTab === 'personal'
                  ? 'bg-white text-black font-semibold shadow-lg'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Personal Cash Flow
            </button>
            <button
              onClick={() => setActiveTab('business')}
              className={`px-5 py-2 rounded-full text-xs font-medium cursor-pointer transition-all ${
                activeTab === 'business'
                  ? 'bg-white text-black font-semibold shadow-lg'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Business Intelligence
            </button>
          </div>
        </div>

        {/* Chart Container Card */}
        <div className="liquid-glass rounded-3xl p-6 md:p-10 border border-white/10 relative overflow-hidden">
          {/* Top Metric Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Monthly Income</span>
                <DollarSign className="w-3.5 h-3.5 text-white/60" />
              </div>
              <span className="text-lg md:text-xl font-bold font-mono text-white">
                ₹85,000
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Monthly Spend</span>
                <Activity className="w-3.5 h-3.5 text-white/40" />
              </div>
              <span className="text-lg md:text-xl font-bold font-mono text-white">
                ₹42,800
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Available Cash</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <span className="text-lg md:text-xl font-bold font-mono text-emerald-400">
                ₹18,400
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Savings Rate</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <span className="text-lg md:text-xl font-bold font-mono text-white">
                28%
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 col-span-2 sm:col-span-1">
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span>Financial Health</span>
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-lg md:text-xl font-bold font-mono text-white">
                82/100
              </span>
            </div>
          </div>

          {/* Chart Display */}
          {activeTab === 'personal' ? (
            <BklitBarChart
              data={personalData}
              xDataKey="month"
              height={300}
              series={[
                { dataKey: 'income', name: 'Monthly Income', fill: '#ffffff' },
                { dataKey: 'expenses', name: 'Living Expenses', fill: '#71717a' },
                { dataKey: 'savings', name: 'Net Savings', fill: '#3f3f46' },
              ]}
            />
          ) : (
            <BklitBarChart
              data={businessData}
              xDataKey="month"
              height={300}
              formatYValue={(v) => `₹${(v / 100000).toFixed(0)}L`}
              formatTooltipValue={(v) => `₹${(v / 100000).toFixed(1)}L`}
              series={[
                { dataKey: 'revenue', name: 'Gross Revenue', fill: '#ffffff' },
                { dataKey: 'opex', name: 'Operating Expenses', fill: '#71717a' },
                { dataKey: 'netProfit', name: 'Net EBITDA', fill: '#3f3f46' },
              ]}
            />
          )}

          {/* Insight Beneath Chart */}
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-white/80 text-xs md:text-sm">
                Dining increased 21%, but your overall monthly spending remains 7.4% below last month.
              </p>
            </div>
            <div className="px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-semibold shrink-0">
              Potential monthly improvement: ₹4,250
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
