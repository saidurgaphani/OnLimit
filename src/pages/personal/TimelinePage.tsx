import React, { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';

export const TimelinePage: React.FC = () => {
  const { personal } = useFinanceData();
  const { timeline, metrics } = personal;

  const [filter, setFilter] = useState('All');

  const filteredEvents = timeline.filter((e) => {
    if (filter === 'All') return true;
    if (filter === 'Income') return e.type === 'income';
    if (filter === 'Spending') return e.type === 'expense';
    if (filter === 'Bills') return e.type === 'bill';
    if (filter === 'Investments') return e.type === 'investment';
    return true;
  });

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Chronological Financial Stream</h2>
            <p className="text-xs text-white/60 mt-1">Past transactions, active obligations, and forecasted events</p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {['All', 'Income', 'Spending', 'Bills', 'Investments'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  filter === f
                    ? 'bg-white text-black font-semibold'
                    : 'bg-white/[0.04] border border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Events List */}
        <div className="liquid-glass rounded-2xl p-6 border border-white/10 relative">
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-white/10 hidden sm:block" />

          <div className="space-y-4 sm:pl-8">
            {filteredEvents.map((evt) => (
              <div key={evt.id} className="relative flex flex-col sm:flex-row items-start justify-between gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.05] transition-colors">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-mono font-bold ${
                      evt.status === 'today'
                        ? 'bg-white text-black ring-4 ring-white/20'
                        : evt.status === 'upcoming'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                        : 'bg-white/10 text-white/40'
                    }`}
                  >
                    {evt.status === 'today' ? 'NOW' : evt.type.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-white">{evt.title}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/50 uppercase border border-white/10">
                        {evt.status}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 mt-0.5">{evt.description}</p>
                    <span className="text-[11px] font-mono text-white/40 mt-1 block">Date: {evt.date}</span>
                  </div>
                </div>

                <div className="font-mono text-right shrink-0">
                  <span className={`text-base font-semibold ${evt.type === 'income' ? 'text-emerald-400' : 'text-white'}`}>
                    {evt.type === 'income' ? '+' : '-'}{metrics.currency}{evt.amount.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
};
