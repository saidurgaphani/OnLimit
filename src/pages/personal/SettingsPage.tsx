import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/app-shell';
import { useAuth } from '../../context/AuthContext';
import { Sliders, ShieldAlert, X } from 'lucide-react';

export const PersonalSettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { userProfile, switchAccountType } = useAuth();
  const [showSwitchModal, setShowSwitchModal] = useState(false);

  const handleConfirmSwitch = () => {
    switchAccountType('business');
    setShowSwitchModal(false);
    navigate('/business/overview');
  };

  return (
    <AppShell>
      <div className="space-y-6 max-w-3xl animate-fade-in">
        <div className="pb-6 border-b border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif-instrument">Account Preferences</h2>
          <p className="text-xs text-white/60 mt-1">Manage your user profile and workspace configuration</p>
        </div>

        {/* Profile Info */}
        <div className="liquid-glass rounded-2xl p-6 border border-white/10 space-y-4">
          <h3 className="text-sm font-semibold text-white">Profile Information</h3>
          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div>
              <span className="text-white/50 block">Name</span>
              <span className="text-white font-semibold">{userProfile?.name}</span>
            </div>
            <div>
              <span className="text-white/50 block">Email</span>
              <span className="text-white font-semibold">{userProfile?.email}</span>
            </div>
            <div>
              <span className="text-white/50 block">Current Workspace</span>
              <span className="text-emerald-400 font-semibold uppercase">{userProfile?.accountType}</span>
            </div>
            <div>
              <span className="text-white/50 block">Currency</span>
              <span className="text-white font-semibold">{userProfile?.currency || '₹'}</span>
            </div>
          </div>
        </div>

        {/* Account Type Switching */}
        <div className="liquid-glass rounded-2xl p-6 border border-white/10 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Switch Workspace Account Type</h3>
            <p className="text-xs text-white/60 mt-1">
              Currently using <strong>Personal Finance Mode</strong>. You can switch your primary workspace to <strong>Business Finance Mode</strong>.
            </p>
          </div>

          <button
            onClick={() => setShowSwitchModal(true)}
            className="px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white text-xs font-semibold hover:bg-white/[0.08] transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sliders className="w-4 h-4 text-accent" />
            Switch to Business Workspace
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showSwitchModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-zinc-900 p-6 border border-white/10 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-3 text-amber-400">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" />
                <h3 className="text-lg font-semibold text-white">Confirm Workspace Switch</h3>
              </div>
              <button onClick={() => setShowSwitchModal(false)} className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-white/60 leading-relaxed mb-6">
              You are about to switch your active workspace from <strong>Personal Finance</strong> to <strong>Business Finance</strong>. Your workspace navigation, metrics, and Copilot context will update accordingly.
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSwitchModal(false)}
                className="px-4 py-2 text-xs text-white/60 hover:text-white rounded-full"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmSwitch}
                className="px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 cursor-pointer"
              >
                Confirm Switch to Business
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
};
