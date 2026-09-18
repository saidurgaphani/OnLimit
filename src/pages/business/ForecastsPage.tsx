import React from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { BarChart3 } from 'lucide-react';

export const ForecastsPage: React.FC = () => {
  const { business } = useFinanceData();
  const { metrics, forecasts } = business;

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Financial Forecasts & Projections</h2>
          <p className="text-xs text-white/60 mt-1">Predictive runway and multi-month cash projections</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">30-Day Projected Surplus</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-emerald-400">{metrics.currency}15.50L</span>
            <span className="text-[11px] text-emerald-400 block mt-1">Estimated August Net Cash</span>
          </div>

          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">90-Day Projected Surplus</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-white">{metrics.currency}49.00L</span>
            <span className="text-[11px] text-white/50 block mt-1">Q3 Cumulative Surplus</span>
          </div>

          <div className="liquid-glass rounded-2xl p-4 border border-white/10">
            <div className="text-xs text-white/50 mb-1">Projected Runway</div>
            <span className="text-xl md:text-2xl font-bold font-mono text-emerald-400">14.8 Months</span>
            <span className="text-[11px] text-emerald-400 block mt-1">Assuming 12% MRR growth</span>
          </div>
        </div>

        <div className="liquid-glass rounded-2xl p-6 border border-white/10">
          <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-accent" /> 12-Month Projected Growth Trajectory
          </h3>
          <p className="text-xs text-white/60 mb-6">Historical fact vs Predictive AI Forecast</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {forecasts.map((f) => (
              <div key={f.month} className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-white text-sm">{f.month}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${f.projected ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'}`}>
                    {f.projected ? 'PROJECTED' : 'HISTORICAL'}
                  </span>
                </div>

                <div className="space-y-1 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/50">Inflows:</span>
                    <span className="text-emerald-400 font-semibold">{metrics.currency}{(f.inflows / 100000).toFixed(2)}L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/50">Outflows:</span>
                    <span className="text-rose-400 font-semibold">{metrics.currency}{(f.outflows / 100000).toFixed(2)}L</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-white/10">
                    <span className="text-white/70 font-bold">Net Cash:</span>
                    <span className="text-accent font-bold">{metrics.currency}{(f.netCash / 100000).toFixed(2)}L</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
};
