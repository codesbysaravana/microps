import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { signupSchema } from '../../lib/validations';
import type { SignupInput } from '../../lib/validations';
import { authService } from '../../services/authService';

interface ExtendedSignupFormInput extends SignupInput {
  organization?: string;
}

export const SignupForm: React.FC = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ExtendedSignupFormInput>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: ExtendedSignupFormInput) => {
    try {
      setError('');
      await authService.signup({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'Account creation failed. Please verify your details.');
    }
  };

  return (
    <div className="w-full">
      <div className="w-full space-y-8">
        {/* Title & Subtitle */}
        <div className="space-y-3">
          <h1 className="font-headline-lg text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
            Create your account
          </h1>
          <p className="font-body-md text-sm sm:text-base text-neutral-400">
            Deploy to your own AWS account, with live build logs.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            role="alert"
            className="p-2.5 rounded bg-red-950/40 border border-red-500/50 text-red-300 text-xs font-mono animate-in fade-in duration-200"
          >
            {error}
          </div>
        )}

        {/* Form Fields */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          <div className="space-y-5">
            {/* Full Name */}
            <div className="group">
              <label
                htmlFor="signup-name"
                className="font-body-md text-sm text-neutral-300 block mb-2"
              >
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                placeholder="Your name"
                className="w-full bg-surface-elevated border border-white/10 focus:border-gold/70 focus:ring-2 focus:ring-gold/20 focus:outline-none rounded-xl px-4 py-3.5 text-ivory placeholder:text-neutral-600 font-mono text-sm transition-colors"
                {...register('name')}
              />
              {errors.name && (
                <span className="block mt-1 text-[11px] font-mono text-red-400">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="group">
              <label
                htmlFor="signup-email"
                className="font-body-md text-sm text-neutral-300 block mb-2"
              >
                Email
              </label>
              <input
                id="signup-email"
                type="email"
                placeholder="name@company.com"
                className="w-full bg-surface-elevated border border-white/10 focus:border-gold/70 focus:ring-2 focus:ring-gold/20 focus:outline-none rounded-xl px-4 py-3.5 text-ivory placeholder:text-neutral-600 font-mono text-sm transition-colors"
                {...register('email')}
              />
              {errors.email && (
                <span className="block mt-1 text-[11px] font-mono text-red-400">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Organization (optional) */}
            <div className="group">
              <label
                htmlFor="signup-org"
                className="font-body-md text-sm text-neutral-300 block mb-2"
              >
                Organization (optional)
              </label>
              <input
                id="signup-org"
                type="text"
                placeholder="Your team or company"
                className="w-full bg-surface-elevated border border-white/10 focus:border-gold/70 focus:ring-2 focus:ring-gold/20 focus:outline-none rounded-xl px-4 py-3.5 text-ivory placeholder:text-neutral-600 font-mono text-sm transition-colors"
                {...register('organization')}
              />
            </div>

            {/* Password */}
            <div className="group">
              <label
                htmlFor="signup-password"
                className="font-body-md text-sm text-neutral-300 block mb-2"
              >
                Password
              </label>
              <input
                id="signup-password"
                type="password"
                placeholder="••••••••••••"
                className="w-full bg-surface-elevated border border-white/10 focus:border-gold/70 focus:ring-2 focus:ring-gold/20 focus:outline-none rounded-xl px-4 py-3.5 text-ivory placeholder:text-neutral-600 font-mono text-sm transition-colors"
                {...register('password')}
              />
              {errors.password && (
                <span className="block mt-1 text-[11px] font-mono text-red-400">
                  {errors.password.message}
                </span>
              )}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-1 sm:pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-gold hover:bg-gold-hover text-[#131313] font-mono text-sm font-bold uppercase tracking-wider transition-all flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99]"
            >
              <span>{isSubmitting ? 'Creating account...' : 'Create Account'}</span>
              {!isSubmitting && (
                <svg className="w-4 h-4 stroke-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              )}
            </button>
          </div>

          {/* Sign In Redirect */}
          <p className="font-body-md text-sm text-neutral-400">
            Already have an account?{' '}
            <Link to="/login" className="text-gold hover:underline">
              Sign in
            </Link>
          </p>

          {/* Divider */}
          <div className="relative flex py-4 items-center select-none">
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
              className="w-full flex items-center justify-center py-3 border border-white/10 rounded-xl hover:border-white/25 transition-colors group text-neutral-200 hover:text-white font-mono text-xs sm:text-sm gap-2.5"
            >
              <svg className="w-4 h-4 text-neutral-400 group-hover:text-gold transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>GitHub</span>
            </button>
            <button
              type="button"
              onClick={() => window.location.href = 'https://microps.in/api/v1/google/auth'}
              className="w-full flex items-center justify-center py-3 border border-white/10 rounded-xl hover:border-white/25 transition-colors group text-neutral-200 hover:text-white font-mono text-xs sm:text-sm gap-2.5"
            >
              <svg className="w-4 h-4 text-neutral-400 group-hover:text-gold transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <span>Google</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
