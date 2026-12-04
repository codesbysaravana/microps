import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { loginSchema } from '../../lib/validations';
import type { LoginInput } from '../../lib/validations';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/useAuthStore';

export const LoginFormCard: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [searchParams] = useSearchParams();
  const [error, setError] = useState('');

  React.useEffect(() => {
    const token = searchParams.get('token');
    const authError = searchParams.get('error');
    if (token) {
      login(token);
      navigate('/dashboard', { replace: true });
    } else if (authError) {
      setError('OAuth authentication failed. Please try again.');
    }
  }, [searchParams, login, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      setError('');
      const response = await authService.login(data);
      login(response.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify your credentials.');
    }
  };

  return (
    <div className="w-full bg-surface-elevated/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-10 relative z-10">
      {/* Welcome Header */}
      <div className="mb-8">
        <h2 className="font-headline-md text-2xl sm:text-3xl font-semibold text-ivory mb-2">
          Welcome back
        </h2>
        <p className="font-body-md text-sm sm:text-base text-neutral-400 opacity-80">
          Sign in to your deployments.
        </p>
      </div>

      {/* Error Alert */}
      {error && (
        <div
          role="alert"
          className="mb-6 p-3 rounded bg-red-950/40 border border-red-500/50 text-red-300 text-xs font-mono animate-in fade-in duration-200"
        >
          {error}
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        {/* Email Field */}
        <div className="group">
          <label
            htmlFor="login-email"
            className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 block mb-2 group-focus-within:text-gold transition-colors"
          >
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            placeholder="name@company.com"
            autoComplete="email"
            className="w-full bg-black/40 border border-white/10 focus:border-gold/60 focus:outline-none rounded-xl px-4 py-3 text-ivory placeholder:text-neutral-600 font-mono text-sm transition-colors"
            {...register('email')}
          />
          {errors.email && (
            <span className="block mt-1.5 text-xs font-mono text-red-400">
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Password Field */}
        <div className="group">
          <div className="flex justify-between items-center mb-2">
            <label
              htmlFor="login-password"
              className="font-mono text-[11px] uppercase tracking-widest text-neutral-400 group-focus-within:text-gold transition-colors"
            >
              Password
            </label>
            <a
              href="#forgot"
              onClick={(e) => {
                e.preventDefault();
                alert('Contact your system administrator to reset terminal credentials.');
              }}
              className="font-mono text-xs text-gold hover:underline"
            >
              Forgot Password?
            </a>
          </div>
          <input
            id="login-password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            className="w-full bg-black/40 border border-white/10 focus:border-gold/60 focus:outline-none rounded-xl px-4 py-3 text-ivory placeholder:text-neutral-600 font-mono text-sm transition-colors"
            {...register('password')}
          />
          {errors.password && (
            <span className="block mt-1.5 text-xs font-mono text-red-400">
              {errors.password.message}
            </span>
          )}
        </div>

        {/* Submit Action */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 sm:py-4 bg-gold hover:bg-gold-hover text-[#131313] font-mono text-sm font-bold uppercase tracking-wider transition-all rounded-full shadow-[0_0_14px_rgba(212,175,55,0.12)] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span>{isSubmitting ? 'Authenticating...' : 'Sign In'}</span>
          </button>
        </div>
      </form>

      {/* Divider */}
      <div className="relative flex py-8 items-center select-none">
        <div className="flex-grow border-t border-white/10"></div>
        <span className="flex-shrink mx-4 font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
          OR
        </span>
        <div className="flex-grow border-t border-white/10"></div>
      </div>

      {/* Social Logins */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => window.location.href = 'https://microps.in/api/v1/github/auth'}
          className="flex items-center justify-center py-3 border border-white/10 rounded-full hover:border-white/25 transition-colors group text-neutral-200 hover:text-white font-mono text-xs sm:text-sm gap-2.5"
        >
          <svg className="w-4 h-4 text-neutral-400 group-hover:text-gold transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>GitHub</span>
        </button>

        <button
          type="button"
          onClick={() => window.location.href = 'https://microps.in/api/v1/google/auth'}
          className="flex items-center justify-center py-3 border border-white/10 rounded-full hover:border-white/25 transition-colors group text-neutral-200 hover:text-white font-mono text-xs sm:text-sm gap-2.5"
        >
          <svg className="w-4 h-4 text-neutral-400 group-hover:text-gold transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
          </svg>
          <span>Google</span>
        </button>
      </div>
    </div>
  );
};
