import React, { useState } from 'react';
import { Wallet, ShieldCheck, Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import { User } from '../types';

interface AuthViewProps {
  onSignIn: (user: User) => void;
}

export default function AuthView({ onSignIn }: AuthViewProps) {
  const [name, setName] = useState('Alex');
  const [email, setEmail] = useState('alex@finwell.com');
  const [password, setPassword] = useState('••••••••');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      onSignIn({
        name,
        email,
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIdioRSWMZz98Qb-E-3Om4ZY1P0hXeIZdFXWnFquq0NHatY0OwO1kPOPK4tbNhWLVxyVuX77Umyut6__w8TloW6mPIOyHggLaT4b6sD-TMH5gCmeGMaSfOHgugkt5REYGuqwlfJ2U4zoBlaSJIEzZY-VH02x8r95L_WrcCLn-g_bPnhGHbvdAMcrs58kD_xoG2SqZcSrFifRUnXa_XPxur5oa-jNaM1ic2szmMtsaIXvj7QLw0g6Q8'
      });
    }
  };

  const handleDemoSignIn = () => {
    onSignIn({
      name: 'Alex',
      email: 'alex@finwell.com',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIdioRSWMZz98Qb-E-3Om4ZY1P0hXeIZdFXWnFquq0NHatY0OwO1kPOPK4tbNhWLVxyVuX77Umyut6__w8TloW6mPIOyHggLaT4b6sD-TMH5gCmeGMaSfOHgugkt5REYGuqwlfJ2U4zoBlaSJIEzZY-VH02x8r95L_WrcCLn-g_bPnhGHbvdAMcrs58kD_xoG2SqZcSrFifRUnXa_XPxur5oa-jNaM1ic2szmMtsaIXvj7QLw0g6Q8'
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-background">
      {/* Visual Left Banner (Branding) */}
      <div className="w-full md:w-1/2 bg-primary flex flex-col justify-between p-8 md:p-16 text-white relative overflow-hidden">
        {/* Subtle geometric circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary-container/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

        {/* Top brand header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white border border-white/20">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-headline font-extrabold text-white leading-none">FinWell</h1>
            <p className="text-[10px] uppercase tracking-widest text-primary-fixed font-semibold font-mono mt-0.5">Wealth Management</p>
          </div>
        </div>

        {/* Hero text */}
        <div className="my-12 md:my-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10 mb-6 text-xs text-primary-fixed">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Bank-grade security encryption</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-headline font-extrabold leading-tight tracking-tight mb-4">
            Simplify your <span className="text-primary-fixed">wealth</span>, optimize your spending.
          </h2>
          <p className="text-sm md:text-base text-primary-fixed/80 max-w-md leading-relaxed font-light">
            Take total control of your accounts, track real-time transfer operations, and gain deep visual spending analytics with elegant ease.
          </p>
        </div>

        {/* Footnote */}
        <div className="text-[11px] text-primary-fixed/60 font-mono flex items-center justify-between">
          <span>© 2026 FinWell Inc.</span>
          <span>Version 1.0.0</span>
        </div>
      </div>

      {/* Forms Right Side */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-white">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h3 className="text-2xl font-headline font-extrabold text-primary mb-2">
              {isSignUp ? 'Create your profile' : 'Welcome back'}
            </h3>
            <p className="text-xs text-on-surface-variant font-medium">
              {isSignUp ? 'Join thousands of smart spenders globally.' : 'Please enter your credentials to access your dashboard.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">Full Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-3 w-4 h-4 text-outline" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-outline" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all"
                  placeholder="alex@finwell.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-outline" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/95 text-on-primary rounded-xl py-3 px-4 font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98] mt-2"
            >
              <span>{isSignUp ? 'Sign Up' : 'Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Sign In Access button */}
          <div className="mt-6">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-outline-variant"></div>
              <span className="flex-shrink mx-4 text-[11px] text-outline uppercase tracking-wider font-semibold font-mono">Or test our demo</span>
              <div className="flex-grow border-t border-outline-variant"></div>
            </div>

            <button
              onClick={handleDemoSignIn}
              className="w-full mt-4 bg-surface-container-low hover:bg-surface-container-high text-primary border border-outline-variant/30 rounded-xl py-3 px-4 font-bold text-sm flex items-center justify-center gap-2.5 transition-all"
            >
              <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-extrabold">A</span>
              <span>Quick Login (Alex)</span>
            </button>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-primary font-semibold hover:underline"
            >
              {isSignUp ? 'Already have an account? Sign In' : 'New to FinWell? Create an account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
