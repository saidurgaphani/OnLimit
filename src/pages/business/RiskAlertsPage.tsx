import React from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { PriorityCard } from '../../components/common/PriorityCard';

export const BusinessRiskAlertsPage: React.FC = () => {
  const { business, dismissAlert } = useFinanceData();
  const { requiresAttention } = business;

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Business Risk & Fraud Alerts</h2>
          <p className="text-xs text-white/60 mt-1">{requiresAttention.length} active risk items identified</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {requiresAttention.map((item) => (
            <PriorityCard
              key={item.id}
              item={item}
              onDismiss={() => dismissAlert('business', item.id)}
            />
          ))}
        </div>
      </div>
    </AppShell>
  );
};
