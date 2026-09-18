import React from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { PieChart, Sparkles } from 'lucide-react';

export const ExpensesPage: React.FC = () => {
  const { business } = useFinanceData();
  const { budgets, metrics } = business;

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Corporate Expense Management</h2>
          <p className="text-xs text-white/60 mt-1">Department burn, fixed vs variable costs, and optimizations</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Total Operating Expenses</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}{(metrics.expenses / 100000).toFixed(2)}L</span>
            <span className="text-[11px] text-white/50 block mt-1">+2.1% monthly burn</span>
          </div>

          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Fixed Costs</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}18.20L</span>
            <span className="text-[11px] text-white/50 block mt-1">Payroll, Office Lease, Software</span>
          </div>

          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Variable Costs</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}10.20L</span>
            <span className="text-[11px] text-white/50 block mt-1">Marketing, AWS Compute, Vendors</span>
          </div>
        </div>

        {/* AI Recommendation Banner */}
        <div className="liquid-glass rounded-2xl p-5 border border-accent/30 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-accent shrink-0 mt-0.5" />
          <div>
            <h4 className="text-[10px] font-mono text-accent uppercase font-semibold">Cost Optimization Insight</h4>
            <p className="text-sm text-white mt-0.5">
              Cloud Infrastructure spend (AWS) increased 27% above baseline. Terminating unused dev sandbox nodes will save <strong>₹68,000 monthly</strong>.
            </p>
          </div>
        </div>

        {/* Department Budgets Breakdown */}
        <div className="liquid-glass rounded-2xl p-6 border border-white/10">
          <h3 className="text-sm font-semibold text-white mb-6 flex items-center gap-2">
            <PieChart className="w-4 h-4 text-accent" /> Department Expense Allocation & Forecast Variance
          </h3>

          <div className="space-y-6">
            {budgets.map((dept) => {
              const pct = Math.min(100, Math.round((dept.spent / dept.allocated) * 100));
              const isOver = dept.spent > dept.allocated;

              return (
                <div key={dept.department} className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{dept.department}</span>
                    <div className="flex items-center gap-3 font-mono">
                      <span className="text-white/50">Spent: {metrics.currency}{dept.spent.toLocaleString()}</span>
                      <span className="text-white/60">/ Allocated: {metrics.currency}{dept.allocated.toLocaleString()}</span>
                      <span className={`font-bold ${isOver ? 'text-rose-400' : 'text-emerald-400'}`}>{pct}%</span>
                    </div>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOver ? 'bg-rose-500' : 'bg-gradient-to-r from-indigo-500 to-accent'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
};
