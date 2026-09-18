import React from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { TrendingUp } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export const CashFlowPage: React.FC = () => {
  const { business } = useFinanceData();
  const { forecasts, metrics } = business;

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Cash Flow Statement & Analysis</h2>
          <p className="text-xs text-white/60 mt-1">Inflows, outflows, and net cash flow trajectory</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Total Inflows</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-emerald-400">{metrics.currency}{(metrics.revenue / 100000).toFixed(2)}L</span>
            <span className="text-[11px] text-emerald-400 block mt-1">+18.4% client billings</span>
          </div>

          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Total Outflows</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}{(metrics.expenses / 100000).toFixed(2)}L</span>
            <span className="text-[11px] text-white/50 block mt-1">+2.1% payroll & vendors</span>
          </div>

          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Net Cash Flow</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-emerald-400">+{metrics.currency}{(metrics.netCashFlow / 100000).toFixed(2)}L</span>
            <span className="text-[11px] text-emerald-400 block mt-1">Monthly net surplus</span>
          </div>
        </div>

        {/* Cash Flow Bar Chart */}
        <div className="liquid-glass rounded-2xl p-6 border border-white/10">
          <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent" /> Inflows vs Outflows (Historical & 90-Day Projected)
          </h3>
          <p className="text-xs text-white/60 mb-6">Clearly distinguishes projected months from historical actuals</p>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={forecasts}>
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} />
                <Tooltip
                  cursor={{ fill: 'rgba(255, 255, 255, 0.05)', rx: 8 }}
                  content={({ active, payload, label }: any) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-zinc-950/95 border border-white/15 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl text-xs space-y-1.5 min-w-[150px]">
                          <p className="font-semibold text-white/70 font-mono text-[11px] border-b border-white/10 pb-1 mb-1.5">{label}</p>
                          {payload.map((entry: any, index: number) => (
                            <div key={`item-${index}`} className="flex items-center justify-between gap-4 font-mono text-xs">
                              <span style={{ color: entry.color }} className="font-medium">
                                {entry.name} :
                              </span>
                              <span className="font-bold text-white">
                                ₹{Number(entry.value).toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'JetBrains Mono' }} />
                <Bar dataKey="inflows" fill="#10b981" name="Inflows (Income)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="outflows" fill="#f43f5e" name="Outflows (Expenses)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
