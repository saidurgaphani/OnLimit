import React, { useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { Plus, X } from 'lucide-react';

export const TeamPage: React.FC = () => {
  const { business } = useFinanceData();
  const [team, setTeam] = useState(business.team);
  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setTeam([
      ...team,
      { name, role: role || 'Financial Analyst', email, status: 'Invited', access: 'Editor' },
    ]);

    setName('');
    setRole('');
    setEmail('');
    setShowModal(false);
  };

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Financial Access Controls</h2>
            <p className="text-xs text-white/60 mt-1">Managing role-based access for OnLimit executives</p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Invite Member
          </button>
        </div>

        <div className="liquid-glass rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/[0.03] border-b border-white/10 text-white/50 font-mono uppercase">
                <tr>
                  <th className="p-3.5 pl-5">Member Name</th>
                  <th className="p-3.5">Role</th>
                  <th className="p-3.5">Email</th>
                  <th className="p-3.5">Access Level</th>
                  <th className="p-3.5 text-right pr-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {team.map((m, i) => (
                  <tr key={i} className="hover:bg-white/[0.03] transition-colors">
                    <td className="p-3.5 pl-5 font-semibold text-white">{m.name}</td>
                    <td className="p-3.5 text-white/60">{m.role}</td>
                    <td className="p-3.5 font-mono text-white/50">{m.email}</td>
                    <td className="p-3.5 font-mono text-accent">{m.access}</td>
                    <td className="p-3.5 text-right pr-5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-zinc-900 p-6 border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Invite Executive Team Member</h3>
              <button onClick={() => setShowModal(false)} className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. David Vance"
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Corporate Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="david@onlimit.io"
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Title / Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Senior Controller"
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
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
                  Send Workspace Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
};
