import React from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { TrendingUp } from 'lucide-react';

export const InvestmentsPage: React.FC = () => {
  const { personal } = useFinanceData();
  const { investments, metrics } = personal;

  const totalInvested = investments.reduce((acc, i) => acc + i.investedAmount, 0);
  const totalValue = investments.reduce((acc, i) => acc + i.currentValue, 0);
  const totalGain = totalValue - totalInvested;
  const overallReturnPct = ((totalGain / totalInvested) * 100).toFixed(1);

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Investments & Assets</h2>
          <p className="text-xs text-white/60 mt-1">Portfolio performance and asset allocation</p>
        </div>

        {/* Top Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Total Portfolio</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}{totalValue.toLocaleString()}</span>
            <span className="text-[11px] text-emerald-400 block mt-1">+{overallReturnPct}% overall</span>
          </div>
          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Total Invested</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}{totalInvested.toLocaleString()}</span>
            <span className="text-[11px] text-white/50 block mt-1">Principal invested</span>
          </div>
          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Unrealized Gains</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-emerald-400">+{metrics.currency}{totalGain.toLocaleString()}</span>
            <span className="text-[11px] text-white/50 block mt-1">Total profit</span>
          </div>
          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Active SIP Commitment</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}45,000/mo</span>
            <span className="text-[11px] text-white/50 block mt-1">3 active mutual fund SIPs</span>
          </div>
        </div>

        {/* Investment Asset Allocation Table */}
        <div className="liquid-glass rounded-2xl border border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent" /> Portfolio Breakdown
            </h3>
            <span className="text-xs font-mono text-white/50">No guaranteed returns</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/[0.03] border-b border-white/10 text-white/50 font-mono uppercase">
                <tr>
                  <th className="p-3.5 pl-5">Asset Name</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Invested</th>
                  <th className="p-3.5">Current Value</th>
                  <th className="p-3.5">Returns</th>
                  <th className="p-3.5 text-right pr-5">Risk Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {investments.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="p-3.5 pl-5 font-semibold text-white">{inv.name}</td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] bg-white/[0.04] border border-white/10 text-accent">
                        {inv.category}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-white/60">{metrics.currency}{inv.investedAmount.toLocaleString()}</td>
                    <td className="p-3.5 font-mono text-white font-semibold">{metrics.currency}{inv.currentValue.toLocaleString()}</td>
                    <td className="p-3.5 font-mono text-emerald-400 font-semibold">+{inv.returnsPercentage}%</td>
                    <td className="p-3.5 text-right pr-5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.04] border border-white/10 text-white/60">
                        {inv.riskLevel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
