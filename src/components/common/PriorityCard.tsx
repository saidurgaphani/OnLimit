import React from 'react';
import { AlertCircle, Clock, ShieldAlert, ArrowRight, X } from 'lucide-react';
import { PriorityItem } from '../../types/finance';

interface PriorityCardProps {
  item: PriorityItem;
  onAction?: () => void;
  onDismiss?: () => void;
}

export const PriorityCard: React.FC<PriorityCardProps> = ({ item, onAction, onDismiss }) => {
  const priorityBadges = {
    urgent: { bg: 'rgba(239, 68, 68, 0.15)', text: '#EF4444', border: 'rgba(239, 68, 68, 0.4)', icon: <ShieldAlert className="w-4 h-4" /> },
    high: { bg: 'rgba(245, 158, 11, 0.15)', text: '#F59E0B', border: 'rgba(245, 158, 11, 0.4)', icon: <AlertCircle className="w-4 h-4" /> },
    medium: { bg: 'rgba(59, 130, 246, 0.15)', text: '#3B82F6', border: 'rgba(59, 130, 246, 0.4)', icon: <Clock className="w-4 h-4" /> },
    info: { bg: 'rgba(16, 185, 129, 0.15)', text: '#10B981', border: 'rgba(16, 185, 129, 0.4)', icon: <Clock className="w-4 h-4" /> },
  }[item.priority];

  return (
    <div className="liquid-glass rounded-2xl p-5 relative flex flex-col justify-between transition-all duration-200 border border-white/10 hover:border-white/20">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: priorityBadges.bg,
              color: priorityBadges.text,
              border: `1px solid ${priorityBadges.border}`,
            }}
          >
            {priorityBadges.icon}
            <span>{item.priority}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-white/50">{item.category}</span>
            {onDismiss && (
              <button
                onClick={onDismiss}
                className="text-white/40 hover:text-white p-1 rounded transition-colors"
                title="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <h4 className="text-base font-semibold text-white mb-1">{item.title}</h4>
        <p className="text-xs text-white/60 mb-3">{item.issue}</p>

        <div className="space-y-1.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] mb-4 text-xs">
          <div className="flex justify-between">
            <span className="text-white/40">Why it matters:</span>
            <span className="text-white font-medium text-right max-w-[65%]">{item.whyItMatters}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">Financial impact:</span>
            <span className="font-mono text-accent font-semibold">{item.financialImpact}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
        <span className="text-xs text-white/60 truncate">{item.recommendedAction}</span>
        <button
          onClick={onAction}
          className="px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <span>Take Action</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
