import React, { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { DecisionComparison } from '../../components/common/DecisionComparison';
import { Sparkles, Plus, X } from 'lucide-react';
import { DecisionScenario } from '../../types/finance';

export const DecisionsPage: React.FC = () => {
  const { personal } = useFinanceData();
  const { scenarios, metrics } = personal;

  const [customTitle, setCustomTitle] = useState('');
  const [customCost, setCustomCost] = useState('');
  const [customRecurring, setCustomRecurring] = useState('');
  const [customList, setCustomList] = useState<DecisionScenario[]>(scenarios);
  const [showCustomModal, setShowCustomModal] = useState(false);

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle || !customCost) return;

    const costNum = Number(customCost);
    const recurringNum = Number(customRecurring) || 0;

    const newScenario: DecisionScenario = {
      id: `ds-${Date.now()}`,
      title: customTitle,
      description: 'Custom financial decision scenario',
      costOrImpact: costNum,
      monthlyRecurringImpact: recurringNum,
      projectedMetrics: {
        cashChange: -costNum,
        freeCashFlowChange: -recurringNum,
        savingsRateChange: costNum > 100000 ? -5.2 : -2.1,
        riskScore: costNum > 200000 ? 'Moderate' : 'Low',
        aiVerdict: `Simulated custom scenario '${customTitle}'. Your liquid reserves will change by -₹${costNum.toLocaleString()}. Emergency buffer stays active.`,
      },
    };

    setCustomList([newScenario, ...customList]);
    setCustomTitle('');
    setCustomCost('');
    setCustomRecurring('');
    setShowCustomModal(false);
  };

  return (
    <AppShell>
      <div className="space-y-8 animate-fade-in">
        {/* Banner */}
        <div className="liquid-glass rounded-2xl p-6 border border-accent/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-accent font-mono text-xs mb-1">
              <Sparkles className="w-4 h-4" />
              <span>REAL-TIME SCENARIO ENGINE</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight font-serif-instrument">Simulate Major Financial Decisions Before Spending</h2>
            <p className="text-xs text-white/60 mt-1">
              Test how purchases, loans, and investment changes impact your cash flow, emergency buffer, and savings rate.
            </p>
          </div>

          <button
            onClick={() => setShowCustomModal(true)}
            className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Build Custom Decision
          </button>
        </div>

        {/* Current Financial Baseline */}
        <div className="liquid-glass rounded-2xl p-4 border border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          <span className="text-white/40">YOUR CURRENT BASELINE:</span>
          <span className="text-white/70">Cash: <strong className="text-white">₹{metrics.availableCash.toLocaleString()}</strong></span>
          <span className="text-white/70">Monthly Income: <strong className="text-white">₹{metrics.monthlyIncome.toLocaleString()}</strong></span>
          <span className="text-white/70">Savings Rate: <strong className="text-emerald-400">{metrics.savingsRate}%</strong></span>
        </div>

        {/* Preset Scenarios List */}
        <div className="space-y-6">
          {customList.map((scenario) => (
            <DecisionComparison
              key={scenario.id}
              scenario={scenario}
              currency={metrics.currency}
            />
          ))}
        </div>
      </div>

      {/* Custom Decision Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-zinc-900 p-6 border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Simulate Custom Decision</h3>
              <button onClick={() => setShowCustomModal(false)} className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddCustom} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Decision Title</label>
                <input
                  type="text"
                  required
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="e.g. Buy Electric Scooter"
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">One-time Outlay (₹)</label>
                  <input
                    type="number"
                    required
                    value={customCost}
                    onChange={(e) => setCustomCost(e.target.value)}
                    placeholder="85000"
                    className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white font-mono placeholder:text-white/40 focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">Monthly Cost (₹)</label>
                  <input
                    type="number"
                    value={customRecurring}
                    onChange={(e) => setCustomRecurring(e.target.value)}
                    placeholder="1200"
                    className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white font-mono placeholder:text-white/40 focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="px-4 py-2 text-xs text-white/60 hover:text-white rounded-full"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 cursor-pointer flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Run Simulation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
};
