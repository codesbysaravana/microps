import React from 'react';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { LandingFooter } from '../components/landing/LandingFooter';

// Source of truth: the repo README. "Status" says whether it is wired up on the live instance.
const items = [
  {
    label: 'Source',
    title: 'GitHub',
    desc: 'Repositories are cloned and built on ephemeral GitHub Actions runners. Bring Your Own Cloud uses GitHub OIDC for AWS access.',
    status: 'Used for builds',
  },
  {
    label: 'Runtime',
    title: 'AWS',
    desc: 'Images are pushed to Amazon ECR and run on ECS Fargate behind an Application Load Balancer. Idle apps scale to zero after 15 minutes.',
    status: 'Runs your app',
  },
  {
    label: 'Diagnostics',
    title: 'OpenAI',
    desc: 'When a build fails, 16 built-in rules check the log first. If none match, an OpenAI fallback suggests a likely cause with a confidence score.',
    status: 'Needs an API key',
  },
  {
    label: 'Billing',
    title: 'Stripe',
    desc: 'Plan checkout and webhooks are built into the backend. Not configured on the live instance yet.',
    status: 'In code, not enabled',
  },
  {
    label: 'Email',
    title: 'Resend',
    desc: 'Transactional email for invitations and notices. Not configured on the live instance yet.',
    status: 'In code, not enabled',
  },
];

export const Integrations: React.FC = () => (
  <div className="min-h-screen bg-black text-[#F5F5F0] flex flex-col font-body-md selection:bg-[#D4AF37] selection:text-black">
    <LandingNavbar />
    <main className="flex-1 max-w-6xl mx-auto w-full px-6 sm:px-12 pt-32 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
        <div className="lg:col-span-7 space-y-5">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Integrations
          </span>
          <h1 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1]">
            Connected services.
          </h1>
        </div>
        <p className="lg:col-span-5 text-sm sm:text-base text-neutral-400 leading-relaxed">
          Only services the code actually uses, with their status on the live instance.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden divide-y divide-white/10">
        {items.map((it) => (
          <div key={it.title} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 p-8 sm:p-10 items-start">
            <div className="md:col-span-2 font-mono text-[10px] uppercase tracking-widest text-[#D4AF37] pt-2">{it.label}</div>
            <h3 className="md:col-span-3 font-headline-md text-2xl font-semibold">{it.title}</h3>
            <p className="md:col-span-5 text-sm text-neutral-400 leading-relaxed">{it.desc}</p>
            <div className="md:col-span-2 md:text-right">
              <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                {it.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </main>
    <LandingFooter />
  </div>
);
