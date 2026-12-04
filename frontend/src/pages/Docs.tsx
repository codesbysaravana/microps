import React from 'react';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { LandingFooter } from '../components/landing/LandingFooter';

const REPO = 'https://github.com/codesbysaravana/microps';

const steps = [
  {
    label: 'Install',
    title: 'Get the CLI',
    body: 'The CLI is published on npm as microps-cli.',
    code: 'npm i -g microps-cli',
  },
  {
    label: 'Sign in',
    title: 'Log in and link a repo',
    body: 'Commands: login, projects, repos, link, deploy.',
    code: 'microps login\nmicrops link',
  },
  {
    label: 'Deploy',
    title: 'Start a deployment',
    body: 'deploy asks for the project name, GitHub repo, branch and port, then starts the build.',
    code: 'microps deploy',
  },
];

export const Docs: React.FC = () => (
  <div className="min-h-screen bg-black text-[#F5F5F0] flex flex-col font-body-md selection:bg-[#D4AF37] selection:text-black">
    <LandingNavbar />
    <main className="flex-1 max-w-6xl mx-auto w-full px-6 sm:px-12 pt-32 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Docs
          </span>
          <h1 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1]">
            Deploy from the terminal.
          </h1>
        </div>
        <p className="lg:col-span-5 text-sm sm:text-base text-neutral-400 leading-relaxed">
          Full documentation is still being written. The README covers the rest.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden grid grid-cols-1 md:grid-cols-3 md:divide-x divide-y md:divide-y-0 divide-white/10">
        {steps.map((s) => (
          <div key={s.title} className="p-8 space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37]">{s.label}</span>
            <h3 className="font-headline-md text-xl font-semibold">{s.title}</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">{s.body}</p>
            <pre className="rounded-xl border border-white/10 bg-black px-4 py-3 font-mono text-xs text-neutral-300 whitespace-pre-wrap">{s.code}</pre>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-neutral-500">
        Architecture, setup and known issues:{' '}
        <a href={REPO} target="_blank" rel="noreferrer" className="text-[#D4AF37] hover:underline">
          README on GitHub
        </a>
        .
      </p>
    </main>
    <LandingFooter />
  </div>
);
