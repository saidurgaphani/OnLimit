import React from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { PriorityCard } from '../../components/common/PriorityCard';
import { Bell } from 'lucide-react';

export const AlertsPage: React.FC = () => {
  const { personal, dismissAlert } = useFinanceData();
  const { needsAttention } = personal;

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Personal Alerts & Risk Signals</h2>
          <p className="text-xs text-white/60 mt-1">{needsAttention.length} signals require review</p>
        </div>

        {needsAttention.length === 0 ? (
          <div className="liquid-glass rounded-2xl p-12 text-center border border-white/10">
            <Bell className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white">All Clear!</h3>
            <p className="text-xs text-white/60 mt-1">No active risk alerts or budget breaches.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {needsAttention.map((item) => (
              <PriorityCard
                key={item.id}
                item={item}
                onDismiss={() => dismissAlert('personal', item.id)}
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};
