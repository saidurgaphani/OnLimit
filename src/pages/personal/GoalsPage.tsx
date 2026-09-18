import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/app-shell';
import { useFinanceData } from '../../context/FinanceDataContext';
import { Sparkles, Plus, X, Edit3, Target } from 'lucide-react';
import Card, { CardData } from '@/components/ui/course-design-cards';
import { Goal } from '../../types/finance';

export const GoalsPage: React.FC = () => {
  const navigate = useNavigate();
  const { personal } = useFinanceData();
  const { metrics } = personal;

  const [goalsList, setGoalsList] = useState<Goal[]>(personal.goals);

  // Edit / Update Modal State
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editTarget, setEditTarget] = useState('');
  const [editCurrent, setEditCurrent] = useState('');
  const [editMonthly, setEditMonthly] = useState('');

  // New Goal Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Emergency Buffer');
  const [newTarget, setNewTarget] = useState('');
  const [newMonthly, setNewMonthly] = useState('');

  const handleOpenEdit = (cardData: CardData) => {
    const matchedGoal = goalsList.find((g) => g.id === cardData.id);
    if (matchedGoal) {
      setEditingGoal(matchedGoal);
      setEditTitle(matchedGoal.title);
      setEditTarget(matchedGoal.targetAmount.toString());
      setEditCurrent(matchedGoal.currentAmount.toString());
      setEditMonthly(matchedGoal.monthlyTarget.toString());
    }
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGoal) return;

    const updatedTarget = Number(editTarget) || editingGoal.targetAmount;
    const updatedCurrent = Number(editCurrent) || editingGoal.currentAmount;
    const updatedMonthly = Number(editMonthly) || editingGoal.monthlyTarget;

    setGoalsList((prev) =>
      prev.map((g) =>
        g.id === editingGoal.id
          ? {
              ...g,
              title: editTitle,
              targetAmount: updatedTarget,
              currentAmount: updatedCurrent,
              monthlyTarget: updatedMonthly,
            }
          : g
      )
    );

    setEditingGoal(null);
  };

  const handleDelete = (id: number | string) => {
    setGoalsList((prev) => prev.filter((g) => g.id !== id));
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newTarget) return;

    const targetNum = Number(newTarget);
    const monthlyNum = Number(newMonthly) || 5000;

    const newGoalItem: Goal = {
      id: `g-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      targetAmount: targetNum,
      currentAmount: 0,
      deadline: '2027-12-31',
      monthlyTarget: monthlyNum,
      predictedCompletion: 'Dec 2027',
    };

    setGoalsList([newGoalItem, ...goalsList]);
    setNewTitle('');
    setNewTarget('');
    setNewMonthly('');
    setShowAddModal(false);
  };

  // Map financial goals data to CardData structure
  const formattedGoals = goalsList.map((g, index) => {
    const pct = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
    const colors = ['green', 'orange', 'blue', 'red'];

    return {
      id: g.id,
      colorClass: colors[index % colors.length],
      date: `Target Date: ${g.predictedCompletion}`,
      title: g.title,
      description: `${g.category} — Saved ${metrics.currency}${g.currentAmount.toLocaleString()} of ${metrics.currency}${g.targetAmount.toLocaleString()}`,
      progressPercent: `${pct}%`,
      progressValue: `${pct}%`,
      countdownText: `+${metrics.currency}${g.monthlyTarget.toLocaleString()}/mo`,
      targetAmount: g.targetAmount,
      currentAmount: g.currentAmount,
      monthlyTarget: g.monthlyTarget,
    };
  });

  return (
    <AppShell>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Financial Goals Tracker</h2>
            <p className="text-xs text-white/60 mt-1">Tracking {goalsList.length} priority milestones with real-time progress</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              New Goal
            </button>

            <button
              onClick={() => navigate('/personal/decisions')}
              className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs font-semibold hover:bg-white/[0.08] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-accent" />
              Simulate Saving
            </button>
          </div>
        </div>

        {/* Goals Grid rendered with Course Design Cards Component */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {formattedGoals.map((cardData) => (
            <Card
              key={cardData.id}
              data={cardData}
              onEdit={handleOpenEdit}
              onUpdateProgress={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>

      {/* Edit Goal Modal */}
      {editingGoal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-zinc-900 p-6 border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-accent" />
                <h3 className="text-lg font-semibold text-white">Edit Goal Details</h3>
              </div>
              <button onClick={() => setEditingGoal(null)} className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Goal Title</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">Current Saved (₹)</label>
                  <input
                    type="number"
                    required
                    value={editCurrent}
                    onChange={(e) => setEditCurrent(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white font-mono focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">Target Goal (₹)</label>
                  <input
                    type="number"
                    required
                    value={editTarget}
                    onChange={(e) => setEditTarget(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white font-mono focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Monthly Contribution (₹)</label>
                <input
                  type="number"
                  value={editMonthly}
                  onChange={(e) => setEditMonthly(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white font-mono focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingGoal(null)}
                  className="px-4 py-2 text-xs text-white/60 hover:text-white rounded-full"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 cursor-pointer">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Goal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-zinc-900 p-6 border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-accent" />
                <h3 className="text-lg font-semibold text-white">Create New Financial Goal</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddGoal} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-white/50 uppercase block mb-1">Goal Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Electric Vehicle Fund"
                  className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">Target Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={newTarget}
                    onChange={(e) => setNewTarget(e.target.value)}
                    placeholder="250000"
                    className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white font-mono focus:outline-none focus:border-white/30"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-white/50 uppercase block mb-1">Monthly Plan (₹)</label>
                  <input
                    type="number"
                    value={newMonthly}
                    onChange={(e) => setNewMonthly(e.target.value)}
                    placeholder="10000"
                    className="w-full px-3 py-2 text-xs bg-white/[0.03] border border-white/10 rounded-xl text-white font-mono focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs text-white/60 hover:text-white rounded-full"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 cursor-pointer">
                  Create Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
};
