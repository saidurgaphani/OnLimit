import React from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';

export const BudgetsPage: React.FC = () => {
  const { business } = useFinanceData();
  const { budgets, metrics } = business;

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Company & Department Budgets</h2>
          <p className="text-xs text-white/60 mt-1">Comparing Budget vs Actual vs Q3 Forecast</p>
        </div>

        <div className="liquid-glass rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/[0.03] border-b border-white/10 text-white/50 font-mono uppercase">
                <tr>
                  <th className="p-3.5 pl-5">Department / Project</th>
                  <th className="p-3.5">Target Budget</th>
                  <th className="p-3.5">Actual Spend</th>
                  <th className="p-3.5">Q3 Forecast</th>
                  <th className="p-3.5 text-right pr-5">Variance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {budgets.map((b) => {
                  const variance = b.allocated - b.spent;
                  return (
                    <tr key={b.department} className="hover:bg-white/[0.03] transition-colors">
                      <td className="p-3.5 pl-5 font-semibold text-white">{b.department}</td>
                      <td className="p-3.5 font-mono text-white/60">{metrics.currency}{b.allocated.toLocaleString()}</td>
                      <td className="p-3.5 font-mono text-white font-semibold">{metrics.currency}{b.spent.toLocaleString()}</td>
                      <td className="p-3.5 font-mono text-accent">{metrics.currency}{b.forecast.toLocaleString()}</td>
                      <td className={`p-3.5 text-right pr-5 font-mono font-semibold ${variance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {variance >= 0 ? '+' : ''}{metrics.currency}{variance.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
