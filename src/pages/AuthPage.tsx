import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, ShieldCheck } from 'lucide-react';
import { PageRoute, SITE_INFO } from '../data/quickshipData';
import { authenticateAdmin, isAdminCredentialsConfigured } from '../auth/adminAuth';

interface AuthPageProps {
  onNavigate: (route: PageRoute) => void;
  onAuthSuccess: (userName: string) => void;
}

export function AuthPage({ onNavigate, onAuthSuccess }: AuthPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isAdminCredentialsConfigured()) {
      setError('Admin login is not configured. Add the intended credentials to the local environment and restart the app.');
      return;
    }

    if (!authenticateAdmin(username, password)) {
      setError('The admin username or password is incorrect.');
      return;
    }

    setError('');
    onAuthSuccess(username.trim());
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F4FF] min-h-[calc(100vh-140px)] flex items-center">
      <div className="mx-auto max-w-5xl w-full rounded-2xl border border-violet-200 bg-white shadow-xl shadow-violet-950/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 bg-gradient-to-br from-[#240E4A] via-violet-900 to-purple-800 p-8 sm:p-10 text-white flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <span className="text-xs font-bold tracking-wide text-violet-300">
              {SITE_INFO.brandName}
            </span>
            <h1 className="font-display text-3xl font-extrabold leading-tight">
              Admin Dashboard Login
            </h1>
            <p className="text-sm leading-relaxed text-violet-200/90">
              Sign in to access QuickShip Enterprises administration tools.
            </p>
          </div>

          <div className="pt-4 border-t border-white/15 flex items-center gap-2 text-xs text-violet-200">
            <ShieldCheck className="h-4 w-4 text-violet-300 shrink-0" />
            <span>Need help? Call {SITE_INFO.phone} ({SITE_INFO.hours})</span>
          </div>
        </div>

        <div className="lg:col-span-7 p-8 sm:p-10 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#1E0B3B]">
              Sign in to Admin Dashboard
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Enter the configured admin username and password.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="admin-username" className="block text-xs font-semibold text-[#1E0B3B] mb-1.5">
                Admin Username or Email
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 pl-10 pr-4 py-2.5 text-sm text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-[#1E0B3B] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-violet-200 bg-violet-50/30 pl-10 pr-4 py-2.5 text-sm text-[#1E0B3B] focus:border-violet-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {error && <p role="alert" className="text-xs font-semibold text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-violet-900/15 hover:bg-violet-800 transition-colors cursor-pointer"
            >
              <span>Sign In to Admin Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="border-t border-violet-100 pt-4 text-xs leading-relaxed text-slate-500">
            This frontend-only login is a basic access gate. Its configured credentials are included in the public app bundle and do not provide production-grade security.
          </p>

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
          >
            Return to website
          </button>
        </div>
      </div>
    </section>
  );
}
