'use client';

import React, { useState, useMemo } from 'react';
import { Button } from './button';
import { Link, useNavigate } from 'react-router-dom';
import {
  AtSignIcon,
  ChevronLeftIcon,
  GlobeIcon,
  LockIcon,
  UserIcon,
} from 'lucide-react';
import { Input } from './input';

export interface AuthPageProps {
  mode?: 'login' | 'signup' | 'forgot-password';
  onSubmitEmail?: (email: string, password?: string, name?: string) => void;
  onGoogleSignIn?: () => void;
  loading?: boolean;
  error?: string;
  successMessage?: string;
}

export function AuthPage({
  mode = 'login',
  onSubmitEmail,
  onGoogleSignIn,
  loading = false,
  error,
  successMessage,
}: AuthPageProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState(
    mode === 'login' ? 'alex.rivera@onlimit.io' : 'alex@onlimit.io'
  );
  const [password, setPassword] = useState('password123');
  const [confirmPassword, setConfirmPassword] = useState('password123');
  const [name, setName] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (mode === 'signup' && password !== confirmPassword) {
      setFormError('Passwords do not match.');
      return;
    }

    if (onSubmitEmail) {
      onSubmitEmail(email, password, name);
    }
  };

  const activeError = error || formError;

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden bg-black text-white selection:bg-white selection:text-black flex flex-col">
      <div className="flex-1 w-full min-h-dvh lg:grid lg:grid-cols-2">
        {/* Left Panel - Hero Branding & Animated Paths (Hidden below lg) */}
        <div className="bg-zinc-950 relative hidden h-full min-h-dvh lg:flex flex-col justify-between border-r border-white/10 p-10 overflow-hidden">
          {/* Ambient gradient overlay */}
          <div className="from-black absolute inset-0 z-10 bg-gradient-to-b via-transparent to-black opacity-80 pointer-events-none" />

          {/* Brand Header */}
          <div className="z-20 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center font-bold text-white text-base">
              <GlobeIcon className="w-5 h-5 text-white" />
            </div>
            <p className="text-xl font-bold tracking-tight font-sans text-white">
              OnLimit
            </p>
          </div>

          {/* Quote Footer */}
          <div className="z-20 mt-auto">
            <blockquote className="space-y-3 max-w-md">
              <p className="text-xl font-serif-instrument text-white/90 leading-relaxed">
                &ldquo;OnLimit unified our personal liquidity and corporate treasury into one single intelligent workspace.&rdquo;
              </p>
              <footer className="font-mono text-xs text-white/60 font-semibold tracking-wider uppercase">
                ~ Alex Rivera, Founder & CFO
              </footer>
            </blockquote>
          </div>

          {/* Background Paths (Clean High-Performance Vector Render) */}
          <div className="absolute inset-0 z-0 opacity-40 pointer-events-none overflow-hidden">
            <FloatingPaths position={1} />
            <FloatingPaths position={-1} />
          </div>
        </div>

        {/* Right Panel - Auth Controls */}
        <div className="relative min-h-dvh w-full flex flex-col justify-between p-6 sm:p-10 md:p-12 overflow-y-auto z-20 bg-black">
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between w-full z-30 mb-4">
            <Button variant="ghost" className="text-white/70 hover:text-white hover:bg-white/10 rounded-full text-xs font-mono px-3.5 py-1.5 h-auto cursor-pointer" asChild>
              <Link to="/">
                <ChevronLeftIcon className="size-4 me-1.5" />
                Back
              </Link>
            </Button>

            {/* Mobile Header Logo */}
            <div className="flex items-center gap-2 lg:hidden">
              <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center font-bold text-white text-xs">
                OL
              </div>
              <p className="text-lg font-bold tracking-tight font-sans text-white">OnLimit</p>
            </div>
          </div>

          {/* Form Centered Container */}
          <div className="w-full max-w-sm mx-auto space-y-5 z-20 my-auto py-4">
            {/* Title / Subtitle */}
            <div className="flex flex-col space-y-1">
              <h1 className="font-serif-instrument text-2xl md:text-3xl font-bold tracking-tight text-white">
                {mode === 'login' && 'Welcome back'}
                {mode === 'signup' && 'Create your account'}
                {mode === 'forgot-password' && 'Forgot your password?'}
              </h1>
              <p className="text-white/60 text-xs md:text-sm">
                {mode === 'login' && 'Sign in to continue to your financial workspace.'}
                {mode === 'signup' && 'Start building your financial workspace.'}
                {mode === 'forgot-password' && "Enter your email and we'll send you a reset link."}
              </p>
            </div>

            {/* Status Messages */}
            {activeError && (
              <div className="p-3 text-xs rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 font-medium text-center">
                {activeError}
              </div>
            )}

            {successMessage && (
              <div className="p-3 text-xs rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-medium text-center">
                {successMessage}
              </div>
            )}

            {/* Social Sign-In */}
            {mode !== 'forgot-password' && (
              <div className="space-y-2">
                <Button
                  type="button"
                  size="lg"
                  onClick={onGoogleSignIn}
                  disabled={loading}
                  className="w-full bg-white text-black hover:bg-white/90 rounded-xl font-semibold text-xs h-11 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Connecting Google...</span>
                    </div>
                  ) : (
                    <>
                      <GoogleIcon className="size-4" />
                      <span>Continue with Google</span>
                    </>
                  )}
                </Button>
              </div>
            )}

            {mode !== 'forgot-password' && <AuthSeparator />}

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === 'signup' && (
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-white/50 uppercase block">Full Name</label>
                  <div className="relative">
                    <Input
                      placeholder="Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-zinc-900/80 border-white/10 rounded-xl text-white placeholder:text-white/30 text-xs ps-9 h-11 focus-visible:ring-primary"
                      type="text"
                      required
                    />
                    <div className="text-white/40 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3">
                      <UserIcon className="size-4" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-white/50 uppercase block">Email Address</label>
                <div className="relative">
                  <Input
                    placeholder="your.email@onlimit.io"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-zinc-900/80 border-white/10 rounded-xl text-white placeholder:text-white/30 text-xs ps-9 h-11 focus-visible:ring-primary"
                    type="email"
                    required
                  />
                  <div className="text-white/40 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3">
                    <AtSignIcon className="size-4" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {mode !== 'forgot-password' && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-mono text-white/50 uppercase block">Password</label>
                    {mode === 'login' && (
                      <Link
                        to="/forgot-password"
                        className="text-[11px] font-mono text-white/50 hover:text-white transition-colors"
                      >
                        Forgot password?
                      </Link>
                    )}
                  </div>
                  <div className="relative">
                    <Input
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-zinc-900/80 border-white/10 rounded-xl text-white placeholder:text-white/30 text-xs ps-9 h-11 focus-visible:ring-primary"
                      type="password"
                      required
                    />
                    <div className="text-white/40 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3">
                      <LockIcon className="size-4" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              )}

              {mode === 'signup' && (
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-white/50 uppercase block">Confirm Password</label>
                  <div className="relative">
                    <Input
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="bg-zinc-900/80 border-white/10 rounded-xl text-white placeholder:text-white/30 text-xs ps-9 h-11 focus-visible:ring-primary"
                      type="password"
                      required
                    />
                    <div className="text-white/40 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3">
                      <LockIcon className="size-4" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black hover:bg-white/90 rounded-xl font-semibold text-xs h-11 transition-all cursor-pointer shadow-lg mt-2 flex items-center justify-center"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  <span>
                    {mode === 'login'
                      ? 'Sign In'
                      : mode === 'signup'
                      ? 'Create Account'
                      : 'Send Reset Link'}
                  </span>
                )}
              </Button>
            </form>

            {/* Footer Navigation */}
            <div className="text-center pt-2">
              {mode === 'login' && (
                <p className="text-xs text-white/60">
                  Don&apos;t have an account?{' '}
                  <Link to="/signup" className="text-white font-semibold underline underline-offset-4 hover:text-white/80">
                    Create one
                  </Link>
                </p>
              )}

              {mode === 'signup' && (
                <p className="text-xs text-white/60">
                  Already have an account?{' '}
                  <Link to="/login" className="text-white font-semibold underline underline-offset-4 hover:text-white/80">
                    Sign in
                  </Link>
                </p>
              )}

              {mode === 'forgot-password' && (
                <p className="text-xs text-white/60">
                  <Link to="/login" className="text-white font-semibold underline underline-offset-4 hover:text-white/80">
                    ← Back to Sign In
                  </Link>
                </p>
              )}
            </div>
          </div>

          {/* Bottom Terms Footer */}
          <div className="w-full text-center pt-4 z-20">
            <p className="text-white/40 text-[11px]">
              By continuing, you agree to OnLimit&apos;s{' '}
              <a href="#" className="hover:text-white underline underline-offset-4">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="hover:text-white underline underline-offset-4">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

function FloatingPaths({ position }: { position: number }) {
  const paths = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      d: `M-${380 - i * 6 * position} -${189 + i * 7}C-${
        380 - i * 6 * position
      } -${189 + i * 7} -${312 - i * 6 * position} ${216 - i * 7} ${
        152 - i * 6 * position
      } ${343 - i * 7}C${616 - i * 6 * position} ${470 - i * 7} ${
        684 - i * 6 * position
      } ${875 - i * 7} ${684 - i * 6 * position} ${875 - i * 7}`,
      width: 0.6 + i * 0.03,
      opacity: 0.12 + (i % 6) * 0.03,
    }));
  }, [position]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="h-full w-full text-white/50"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={path.opacity}
          />
        ))}
      </svg>
    </div>
  );
}

const GoogleIcon = (props: React.ComponentProps<'svg'>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

const AuthSeparator = () => {
  return (
    <div className="flex w-full items-center justify-center my-3">
      <div className="bg-white/10 h-px w-full" />
      <span className="text-white/40 px-3 text-xs font-mono uppercase">OR</span>
      <div className="bg-white/10 h-px w-full" />
    </div>
  );
};
