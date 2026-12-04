import React from 'react';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { LandingFooter } from '../components/landing/LandingFooter';

// Draft wording limited to what the README supports. Needs legal review before real customers rely on it.
const sections = [
  {
    title: 'What we collect',
    body: 'Account details you give us (name, email, organization), the repositories and settings you connect, build and deploy logs, and environment variables you add. Environment variables are encrypted at rest with AES-256-GCM. We read your repository only to detect the runtime and build the image.',
  },
  {
    title: 'How deployments run',
    body: 'Builds run on ephemeral GitHub Actions runners. Images are pushed to Amazon ECR and run on ECS Fargate, each tenant with its own image tags and URL. Idle apps scale to zero after 15 minutes. With Bring Your Own Cloud, MicrOps uses short-lived credentials through GitHub OIDC and does not hold long-lived AWS access keys.',
  },
  {
    title: 'Acceptable use',
    body: 'Do not deploy malicious workloads or cryptominers, or use MicrOps for network abuse. We may suspend a workspace that does.',
  },
  {
    title: 'Plans and billing',
    body: 'Plans are listed on the pricing section of the home page. Billing through Stripe is not enabled on this instance yet, and plan limits are not enforced yet.',
  },
  {
    title: 'Contact',
    body: 'Questions about this page: contact@microps.in.',
  },
];

export const Policy: React.FC = () => (
  <div className="min-h-screen bg-black text-[#F5F5F0] flex flex-col font-body-md selection:bg-[#D4AF37] selection:text-black">
    <LandingNavbar />
    <main className="flex-1 max-w-4xl mx-auto w-full px-6 sm:px-12 pt-32 pb-24">
      <div className="space-y-5 mb-12">
        <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
          Privacy and terms
        </span>
        <h1 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1]">Privacy and terms.</h1>
        <p className="text-sm text-neutral-400 leading-relaxed">
          A short, plain summary. This is a draft and not yet reviewed by a lawyer.
        </p>
      </div>
      <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden divide-y divide-white/10">
        {sections.map((s) => (
          <section key={s.title} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 p-8">
            <h2 className="md:col-span-4 font-headline-md text-xl font-semibold">{s.title}</h2>
            <p className="md:col-span-8 text-sm text-neutral-400 leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </main>
    <LandingFooter />
  </div>
);
