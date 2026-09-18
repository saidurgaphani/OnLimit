import React, { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { Search, Plus, AlertTriangle, ArrowDownRight, ArrowUpRight, X } from 'lucide-react';

export const TransactionsPage: React.FC = () => {
  const { personal, addPersonalTransaction } = useFinanceData();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);

  // New Transaction Form State
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food & Dining');
  const [type, setType] = useState<'credit' | 'debit'>('debit');

  const filtered = personal.transactions.filter((tx) => {
    const matchesSearch = tx.description.toLowerCase().includes(search.toLowerCase()) || tx.account.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || tx.category === categoryFilter;
    const matchesType = typeFilter === 'All' || tx.type === typeFilter;
    return matchesSearch && matchesCategory && matchesType;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount) return;

    addPersonalTransaction({
      date: new Date().toISOString().split('T')[0],
      description: desc,
      category,
      amount: Number(amount),
      type,
      account: 'HDFC Bank ****4921',
      status: 'completed',
    });

    setDesc('');
    setAmount('');
    setShowModal(false);
  };

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Transaction Log</h2>
            <p className="text-xs text-white/60 mt-1">Viewing {filtered.length} of {personal.transactions.length} records</p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Log Transaction
          </button>
        </div>

        {/* Filters */}
        <div className="liquid-glass rounded-2xl p-4 border border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search description, account..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
            />
          </div>

          <div className="flex items-center gap-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Food & Dining">Food & Dining</option>
              <option value="Shopping">Shopping</option>
              <option value="Utilities">Utilities</option>
              <option value="Travel & Cab">Travel & Cab</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Investment">Investment</option>
              <option value="Income">Income</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none"
            >
              <option value="All">All Types</option>
              <option value="debit">Debit (Expenses)</option>
              <option value="credit">Credit (Income)</option>
            </select>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="liquid-glass rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/[0.03] border-b border-white/10 text-white/50 font-mono uppercase">
                <tr>
                  <th className="p-3.5 pl-5">Date</th>
                  <th className="p-3.5">Description</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5">Account</th>
                  <th className="p-3.5 text-right pr-5">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="p-3.5 pl-5 font-mono text-white/60">{tx.date}</td>
                    <td className="p-3.5 font-medium text-white">
                      <div className="flex items-center gap-2">
                        {tx.type === 'credit' ? (
                          <ArrowUpRight className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-rose-400 shrink-0" />
                        )}
                        <span>{tx.description}</span>

                        {tx.anomaly && (
                          <span
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30"
                            title={tx.anomalyReason}
                          >
                            <AlertTriangle className="w-3 h-3" /> Anomaly Flagged
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] bg-white/[0.04] border border-white/10 text-white/60">
                        {tx.category}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-white/50">{tx.account}</td>
                    <td className={`p-3.5 text-right pr-5 font-mono font-semibold text-sm ${tx.type === 'credit' ? 'text-emerald-400' : 'text-white'}`}>
                      {tx.type === 'credit' ? '+' : '-'}{personal.metrics.currency}{tx.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Log Transaction Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-zinc-900 p-6 border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Log New Transaction</h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Description</label>
                <input
                  type="text"
                  required
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="e.g. Grocery Store"
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">Amount</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="1250"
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
                    <option value="debit">Debit (Expense)</option>
                    <option value="credit">Credit (Income)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none"
                >
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Travel & Cab">Travel & Cab</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Investment">Investment</option>
                  <option value="Income">Income</option>
                </select>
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
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
};
