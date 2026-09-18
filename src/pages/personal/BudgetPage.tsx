import React, { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { Sparkles, AlertCircle, PieChart } from 'lucide-react';
import { RingChart, Ring, RingCenter } from '../../components/ui/ring-chart';

export const BudgetPage: React.FC = () => {
  const { personal } = useFinanceData();
  const { budgets, metrics } = personal;

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const totalAllocated = budgets.reduce((acc, item) => acc + item.allocated, 0);
  const totalSpent = budgets.reduce((acc, item) => acc + item.spent, 0);
  const totalRemaining = totalAllocated - totalSpent;

  const RING_COLORS = [
    '#3b82f6', // Housing & Rent - Blue
    '#10b981', // Food & Dining - Emerald
    '#f43f5e', // Shopping - Rose
    '#8b5cf6', // Utilities & Bills - Purple
    '#06b6d4', // Travel & Cab - Cyan
    '#f59e0b', // Entertainment - Amber
    '#ec4899', // Health & Fitness - Pink
  ];

  const ringData = budgets.map((b, idx) => ({
    label: b.category,
    value: b.spent,
    maxValue: b.allocated,
    color: b.spent > b.allocated ? '#f43f5e' : RING_COLORS[idx % RING_COLORS.length],
  }));

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-sans">Monthly Budget Planner</h2>
          <p className="text-xs text-white/60 mt-1 font-mono">Track and optimize your monthly budget allocations</p>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="flex items-center justify-between text-xs text-white/50 mb-1 font-mono">
              <span>Planned Budget</span>
            </div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}{totalAllocated.toLocaleString()}</span>
            <span className="text-[11px] text-white/50 block mt-1 font-mono">Allocated across {budgets.length} categories</span>
          </div>

          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="flex items-center justify-between text-xs text-white/50 mb-1 font-mono">
              <span>Actual Spend</span>
            </div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}{totalSpent.toLocaleString()}</span>
            <span className="text-[11px] text-emerald-400 block mt-1 font-mono">{Math.round((totalSpent / totalAllocated) * 100)}% utilized</span>
          </div>

          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="flex items-center justify-between text-xs text-white/50 mb-1 font-mono">
              <span>Remaining Buffer</span>
            </div>
            <span className="text-xl md:text-2xl font-bold font-mono text-emerald-400">{metrics.currency}{totalRemaining.toLocaleString()}</span>
            <span className="text-[11px] text-white/50 block mt-1 font-mono">Available for remaining days</span>
          </div>
        </div>

        {/* AI Budget Recommendation Banner */}
        <div className="liquid-glass rounded-2xl p-5 border border-accent/30 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-accent shrink-0 mt-0.5" />
          <div>
            <h4 className="text-[10px] font-mono text-accent uppercase font-semibold tracking-wider">AI Budget Optimizer</h4>
            <p className="text-sm text-white mt-0.5">
              You can save <strong>₹3,200 this month</strong> by capping discretionary Shopping at ₹14,000 and reallocating unused Entertainment budget.
            </p>
          </div>
        </div>

        {/* Ring Chart & Category Allocations Container */}
        <div className="liquid-glass rounded-3xl p-6 md:p-8 border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 pb-4 border-b border-white/10 gap-4">
            <div>
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <PieChart className="w-4 h-4 text-white" /> Category Allocations & Spend Variance
              </h3>
              <p className="text-xs text-white/50 font-mono mt-0.5">Multi-ring visual breakdown of spent vs allocated category targets</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Multi-Ring Chart Visual */}
            <div className="lg:col-span-5 flex justify-center py-4 relative">
              <RingChart
                data={ringData}
                size={340}
                strokeWidth={11}
                ringGap={7}
                baseInnerRadius={55}
                hoveredIndex={hoveredIndex}
                onHoverChange={setHoveredIndex}
              >
                {ringData.map((item, index) => (
                  <Ring key={item.label} index={index} color={item.color} />
                ))}
                <RingCenter
                  defaultLabel="Total Spend"
                  formatValue={(val) => `${metrics.currency}${val.toLocaleString()}`}
                />
              </RingChart>
            </div>

            {/* Category Breakdown List */}
            <div className="lg:col-span-7 space-y-4">
              {budgets.map((item, idx) => {
                const pct = Math.min(100, Math.round((item.spent / item.allocated) * 100));
                const isOver = item.spent > item.allocated;
                const ringColor = ringData[idx]?.color || RING_COLORS[idx % RING_COLORS.length];
                const isHovered = hoveredIndex === idx;

                return (
                  <div
                    key={item.category}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`p-3.5 rounded-2xl transition-all duration-200 cursor-pointer border ${
                      isHovered
                        ? 'bg-white/[0.06] border-white/20 shadow-lg'
                        : 'bg-white/[0.02] border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3 h-3 rounded-full shrink-0 shadow-[0_0_8px_rgba(255,255,255,0.2)]"
                          style={{ backgroundColor: ringColor }}
                        />
                        <span className="font-semibold text-white">{item.category}</span>
                      </div>

                      <div className="flex items-center gap-3 font-mono">
                        <span className="text-white/60">
                          Spent: {metrics.currency}{item.spent.toLocaleString()}
                        </span>
                        <span className="text-white/40">
                          / Budget: {metrics.currency}{item.allocated.toLocaleString()}
                        </span>
                        <span className={`font-bold px-2 py-0.5 rounded-md text-[11px] ${
                          isOver ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        }`}>
                          {pct}%
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden relative">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: ringColor,
                        }}
                      />
                    </div>

                    {isOver && (
                      <p className="text-[11px] text-rose-400 flex items-center gap-1 font-mono mt-1.5">
                        <AlertCircle className="w-3 h-3" /> Exceeded target by {metrics.currency}{(item.spent - item.allocated).toLocaleString()}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
