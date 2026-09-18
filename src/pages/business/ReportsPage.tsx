import React from 'react';
import { AppShell } from '@/components/app-shell';
import { FileText, Download, Share2, Eye } from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const reportList = [
    { title: 'Profit & Loss Statement (Q2 2026)', type: 'P&L Summary', period: 'Apr - Jun 2026', status: 'Final' },
    { title: 'Executive Financial Summary', type: 'Executive Report', period: 'YTD 2026', status: 'Final' },
    { title: 'Accounts Receivable Aging Report', type: 'Receivables', period: 'As of Aug 2026', status: 'Live' },
    { title: 'Corporate Tax & GST Reconciliation', type: 'Tax Summary', period: 'Q1 FY26-27', status: 'Audited' },
    { title: 'Department Budget Variance', type: 'Budget Report', period: 'July 2026', status: 'Final' },
  ];

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Financial Reports & Statements</h2>
          <p className="text-xs text-white/60 mt-1">Export compliant financial statements for stakeholders and tax authorities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportList.map((r, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-accent" />
                    <h3 className="text-sm font-semibold text-white">{r.title}</h3>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {r.status}
                  </span>
                </div>

                <div className="space-y-1 font-mono text-xs text-white/60 mb-4">
                  <div className="flex justify-between">
                    <span className="text-white/40">Type:</span>
                    <span>{r.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Period:</span>
                    <span>{r.period}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
                <button className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs font-medium hover:bg-white/[0.08] transition-all flex items-center gap-1.5 cursor-pointer">
                  <Eye className="w-3.5 h-3.5" /> View
                </button>
                <button className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs font-medium hover:bg-white/[0.08] transition-all flex items-center gap-1.5 cursor-pointer">
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
                <button className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs font-medium hover:bg-white/[0.08] transition-all flex items-center gap-1.5 cursor-pointer">
                  <Share2 className="w-3.5 h-3.5" /> Share
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
