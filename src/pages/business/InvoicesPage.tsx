import React, { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { Plus, X } from 'lucide-react';

export const InvoicesPage: React.FC = () => {
  const { business, addInvoice, markInvoicePaid } = useFinanceData();
  const { invoices, metrics } = business;

  const [showModal, setShowModal] = useState(false);
  const [entityName, setEntityName] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'receivable' | 'payable'>('receivable');
  const [dueDate, setDueDate] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entityName || !amount) return;

    addInvoice({
      invoiceNumber: `INV-2026-${Math.floor(Math.random() * 800) + 100}`,
      entityName,
      type,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: dueDate || '2026-08-30',
      amount: Number(amount),
      taxAmount: Number(amount) * 0.18,
      status: 'pending',
      itemsCount: 2,
    });

    setEntityName('');
    setAmount('');
    setShowModal(false);
  };

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Invoice Ledger</h2>
            <p className="text-xs text-white/60 mt-1">Tracking receivables, payables, and automated payment reminders</p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Create New Invoice
          </button>
        </div>

        {/* Invoices Table */}
        <div className="liquid-glass rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/[0.03] border-b border-white/10 text-white/50 font-mono uppercase">
                <tr>
                  <th className="p-3.5 pl-5">Invoice #</th>
                  <th className="p-3.5">Party / Entity</th>
                  <th className="p-3.5">Type</th>
                  <th className="p-3.5">Due Date</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right pr-5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {invoices.map((inv) => {
                  const statusBadges = {
                    paid: { bg: 'rgba(16, 185, 129, 0.15)', text: '#10B981', border: 'rgba(16, 185, 129, 0.4)' },
                    pending: { bg: 'rgba(59, 130, 246, 0.15)', text: '#3B82F6', border: 'rgba(59, 130, 246, 0.4)' },
                    overdue: { bg: 'rgba(239, 68, 68, 0.15)', text: '#EF4444', border: 'rgba(239, 68, 68, 0.4)' },
                    draft: { bg: 'rgba(113, 113, 122, 0.15)', text: '#A1A1AA', border: 'rgba(113, 113, 122, 0.4)' },
                  }[inv.status];

                  return (
                    <tr key={inv.id} className="hover:bg-white/[0.03] transition-colors">
                      <td className="p-3.5 pl-5 font-mono font-semibold text-accent">{inv.invoiceNumber}</td>
                      <td className="p-3.5 font-semibold text-white">{inv.entityName}</td>
                      <td className="p-3.5">
                        <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase bg-white/[0.04] border border-white/10 text-white/60">
                          {inv.type}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono text-white/60">{inv.dueDate}</td>
                      <td className="p-3.5 font-mono font-semibold text-white">
                        {metrics.currency}{inv.amount.toLocaleString()}
                      </td>
                      <td className="p-3.5">
                        <span
                          className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold uppercase"
                          style={{
                            backgroundColor: statusBadges.bg,
                            color: statusBadges.text,
                            border: `1px solid ${statusBadges.border}`,
                          }}
                        >
                          {inv.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right pr-5">
                        {inv.status !== 'paid' && (
                          <button
                            onClick={() => markInvoicePaid(inv.id)}
                            className="px-3 py-1 rounded-full text-[11px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30 transition-colors cursor-pointer"
                          >
                            Mark Paid
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-zinc-900 p-6 border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Create New Invoice</h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Party / Entity Name</label>
                <input
                  type="text"
                  required
                  value={entityName}
                  onChange={(e) => setEntityName(e.target.value)}
                  placeholder="e.g. Acme Tech Solutions"
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="150000"
                    className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white font-mono placeholder:text-white/40 focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none"
                  >
                    <option value="receivable">Receivable (Incoming)</option>
                    <option value="payable">Payable (Outgoing)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs text-white/60 hover:text-white rounded-full"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 cursor-pointer">
                  Create Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
};
