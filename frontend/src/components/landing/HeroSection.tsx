import React from 'react';
import { Link } from 'react-router-dom';
import { ShinyText } from '../ui/ShinyText';
import { PipelineRunCard } from './PipelineRunCard';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full pt-24 pb-28 sm:pt-32 sm:pb-36 px-6 sm:px-12 text-center flex flex-col items-center justify-center select-none overflow-hidden">
      {/* Background & Ambient Living Cloud Infrastructure Plasma Layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Static gold glow: cheap radial gradients instead of a WebGL shader */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_38%,rgba(201,152,45,0.30),transparent_70%),radial-gradient(ellipse_35%_30%_at_70%_60%,rgba(201,152,45,0.14),transparent_70%)]" />
        {/* Soft radial mask and overlay so Plasma fades naturally into obsidian background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.68)_55%,#000000_92%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-transparent to-[#000000]" />
      </div>

      {/* Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(212,175,55,0.07),transparent_70%)] pointer-events-none z-0"></div>

      {/* Hero Content Wrapper */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center justify-center">
        {/* Hero Massive Typography - Visual Source of Truth */}
        <div className="space-y-2 mb-8 max-w-5xl">
          <h1 className="font-headline-lg text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.2] animate-in fade-in slide-in-from-bottom-6 duration-700">
            <span className="block text-[#F5F5F0] pb-3 -mb-3 overflow-visible">
              <ShinyText text="The Operating System" color="#F5F5F0" shineColor="#ffffff" speed={6} delay={10} spread={100} className="pb-3 -mb-3" />
            </span>
            <span className="block text-gold ">
              for Cloud
            </span>
            <span className="block text-gold ">
              Deployments.
            </span>
          </h1>
        </div>

        {/* Subtitle Storytelling */}
        <p className="font-body-md text-base sm:text-lg lg:text-xl text-neutral-400 max-w-xl leading-relaxed mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
          Paste a Git repo and MicrOps builds it and runs it on AWS, with live logs and no pipeline config to write.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
          <Link
            to="/signup"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-gold hover:bg-gold-hover text-[#131313] font-mono text-xs sm:text-sm font-bold tracking-widest uppercase shadow-[0_0_14px_rgba(212,175,55,0.12)] hover:shadow-[0_0_22px_rgba(212,175,55,0.22)] transition-all duration-300"
          >
            <span>Start deploying</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          <Link
            to="/docs"
            className="inline-flex items-center px-8 py-3.5 rounded-full border border-white/15 hover:border-white/30 text-neutral-200 font-mono text-xs sm:text-sm tracking-widest uppercase transition-colors"
          >
            Read the docs
          </Link>
        </div>

        {/* Stats row */}
        <div className="mt-16 pt-8 border-t border-white/10 w-full grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 sm:divide-x divide-white/10">
          {[
            ['AWS Fargate', 'Your app runs as a container'],
            ['Live logs', 'Build output streamed as it runs'],
            ['Public code', 'Read the source on GitHub'],
          ].map(([title, caption]) => (
            <div key={title} className="px-6">
              <div className="font-headline-md text-2xl text-[#F5F5F0]">{title}</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-neutral-500">{caption}</div>
            </div>
          ))}
        </div>

        <PipelineRunCard />
      </div>
    </section>
  );
};
