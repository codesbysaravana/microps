import React from 'react';
import costArt from '../../assets/ai-cost.svg';
import diagnoseArt from '../../assets/ai-diagnose.svg';

const Banner: React.FC<{ src: string; alt: string }> = ({ src, alt }) => (
  <div className="relative aspect-[8/3] overflow-hidden bg-black">
    <img src={src} alt={alt} draggable={false} className="absolute inset-0 w-full h-full object-cover select-none" />
    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
  </div>
);

const Fact: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="rounded-xl border border-white/10 bg-black/60 px-4 py-3 font-mono text-xs flex items-center justify-between gap-4">
    <span className="text-neutral-400">{label}</span>
    <span className="text-gold font-bold">{value}</span>
  </div>
);

// Providers MicrOps actually works with today (see README): GitHub for source, AWS for build output and runtime.
const providers = [
  { tag: 'GIT', name: 'GitHub' },
  { tag: 'ECR', name: 'Amazon ECR' },
  { tag: 'ECS', name: 'ECS Fargate' },
  { tag: 'ALB', name: 'Application Load Balancer' },
];

export const AiIntegrationsSection: React.FC = () => {
  return (
    <section id="ai" className="py-24 px-6 sm:px-12 max-w-6xl mx-auto select-none border-t border-[#1C1B1B]">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16 items-end mb-14">
        <div className="lg:col-span-3 space-y-5">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Build assistance
          </span>
          <h2 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#F5F5F0]">
            Infrastructure that thinks ahead.
          </h2>
        </div>
        <p className="lg:col-span-2 font-body-md text-base text-neutral-400 leading-relaxed">
          MicrOps sizes your app before it builds, and reads the logs for you when a build fails.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden grid grid-cols-1 md:grid-cols-2 md:divide-x divide-y md:divide-y-0 divide-white/10">
        <div className="flex flex-col">
          <Banner src={costArt} alt="Rising columns with a dotted target line across them" />
          <div className="p-8 sm:p-10 pt-2 flex flex-col gap-6 flex-1 justify-between">
            <div>
              <span className="font-mono text-[11px] text-gold uppercase tracking-widest font-bold block mb-3">Cost Oracle</span>
              <h3 className="font-body-md text-2xl text-[#F5F5F0] mb-4">Size and cost before you build</h3>
              <p className="font-body-md text-sm text-neutral-400 leading-relaxed">
                MicrOps inspects the repo, detects the runtime and framework, and suggests a Fargate CPU and memory size with a cost estimate before anything is built.
              </p>
            </div>
            <Fact label="Default task size" value="256 CPU / 512 MB" />
          </div>
        </div>

        <div className="flex flex-col">
          <Banner src={diagnoseArt} alt="Log lines under a magnifying glass with a check mark" />
          <div className="p-8 sm:p-10 pt-2 flex flex-col gap-6 flex-1 justify-between">
            <div>
              <span className="font-mono text-[11px] text-gold uppercase tracking-widest font-bold block mb-3">Failure diagnostics</span>
              <h3 className="font-body-md text-2xl text-[#F5F5F0] mb-4">A root cause, not a wall of logs</h3>
              <p className="font-body-md text-sm text-neutral-400 leading-relaxed">
                When a build fails, built-in rules and an AI fallback read the logs and return a likely cause with a confidence score. Apply the fix in one click and the build retries.
              </p>
            </div>
            <Fact label="Built-in rules" value="16" />
          </div>
        </div>
      </div>

      <div className="mt-20 space-y-8 text-center">
        <h3 className="font-body-md text-xl sm:text-2xl text-neutral-300">Works with GitHub and your AWS account</h3>
        <div className="rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/10">
          {providers.map((p) => (
            <div key={p.tag} className="p-8 flex flex-col items-center gap-2 font-mono text-xs text-neutral-400 hover:bg-white/[0.02] transition-colors">
              <span className="text-lg text-gold font-bold">{p.tag}</span>
              <span>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
