import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { DecisionScenario } from '../../types/finance';

interface DecisionComparisonProps {
  scenario: DecisionScenario;
  onApplyScenario?: () => void;
  currency?: string;
  isBusiness?: boolean;
}

export const DecisionComparison: React.FC<DecisionComparisonProps> = ({
  scenario,
  onApplyScenario,
  currency = '₹',
  isBusiness = false,
}) => {
  const { projectedMetrics } = scenario;

  const riskBadge = {
    Low: { bg: 'rgba(16, 185, 129, 0.15)', text: '#10B981', border: 'rgba(16, 185, 129, 0.4)' },
    Moderate: { bg: 'rgba(245, 158, 11, 0.15)', text: '#F59E0B', border: 'rgba(245, 158, 11, 0.4)' },
    High: { bg: 'rgba(239, 68, 68, 0.15)', text: '#EF4444', border: 'rgba(239, 68, 68, 0.4)' },
  }[projectedMetrics.riskScore];

  return (
    <div className="liquid-glass rounded-2xl p-6 border border-white/10 relative overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-5 border-b border-white/10">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-lg font-semibold text-white">{scenario.title}</h3>
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold"
              style={{
                backgroundColor: riskBadge.bg,
                color: riskBadge.text,
                border: `1px solid ${riskBadge.border}`,
              }}
            >
              {projectedMetrics.riskScore} Risk
            </span>
          </div>
          <p className="text-sm text-white/60">{scenario.description}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-white/60">
            Cost: <strong className="text-white">{currency}{scenario.costOrImpact.toLocaleString()}</strong>
          </span>
          {onApplyScenario && (
            <button
              onClick={onApplyScenario}
              className="px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Simulate Live
            </button>
          )}
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
          <span className="text-xs font-mono text-white/50 block mb-1">CASH RESERVES</span>
          <div className="flex items-baseline gap-2 font-mono text-lg font-semibold text-white">
            <span>{projectedMetrics.cashChange >= 0 ? '+' : ''}{currency}{projectedMetrics.cashChange.toLocaleString()}</span>
          </div>
          <span className="text-xs text-white/40">Net Outflow / Capital</span>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
          <span className="text-xs font-mono text-white/50 block mb-1">MONTHLY FREE CASH FLOW</span>
          <div className="flex items-baseline gap-2 font-mono text-lg font-semibold text-white">
            <span>{projectedMetrics.freeCashFlowChange >= 0 ? '+' : ''}{currency}{(projectedMetrics.freeCashFlowChange || 0).toLocaleString()}</span>
          </div>
          <span className="text-xs text-white/40">Recurring Cash Impact</span>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
          <span className="text-xs font-mono text-white/50 block mb-1">
            {isBusiness ? 'CASH RUNWAY' : 'SAVINGS RATE'}
          </span>
          <div className="flex items-baseline gap-2 font-mono text-lg font-semibold text-white">
            {isBusiness ? (
              <span>{projectedMetrics.runwayMonthsChange} Months</span>
            ) : (
              <span>{projectedMetrics.savingsRateChange >= 0 ? '+' : ''}{projectedMetrics.savingsRateChange}%</span>
            )}
          </div>
          <span className="text-xs text-white/40">{isBusiness ? 'Runway Delta' : 'Monthly Buffer'}</span>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col justify-center">
          <span className="text-xs font-mono text-white/50 block mb-1">AI FEASIBILITY</span>
          <div className="flex items-center gap-1.5 font-semibold text-sm text-accent">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Feasible with Plan</span>
          </div>
        </div>
      </div>

      {/* AI Interpretation Banner */}
      <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-accent shrink-0 mt-0.5" />
        <div>
          <h5 className="text-xs font-mono text-accent uppercase font-semibold mb-1">Copilot Financial Interpretation</h5>
          <p className="text-sm text-white/80 leading-relaxed">{projectedMetrics.aiVerdict}</p>
        </div>
      </div>
    </div>
  );
};
