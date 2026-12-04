import React, { useState } from 'react';
import flowArt from '../../assets/pipeline-flow.svg';

// Sample data for illustration only. Stage names and timings are not live numbers.
const stages = [
  { id: 1, name: 'Clone repository', status: 'COMPLETE', time: '2s' },
  { id: 2, name: 'Build container image', status: 'COMPLETE', time: '58s' },
  { id: 3, name: 'Push to ECR', status: 'COMPLETE', time: '12s' },
  { id: 4, name: 'Deploy to ECS Fargate', status: 'ACTIVE', time: '' },
];

export const VisualPipelineSection: React.FC = () => {
  const [activeStage, setActiveStage] = useState(4);

  return (
    <section id="pipeline" className="py-24 px-6 sm:px-12 max-w-6xl mx-auto select-none border-t border-[#1C1B1B]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Story column */}
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Autonomous Pipelines
          </span>
          <h2 className="font-headline-md text-4xl sm:text-5xl font-semibold leading-[1.1] text-[#F5F5F0]">
            From Git push to global edge in seconds.
          </h2>
          <p className="font-body-md text-sm sm:text-base text-neutral-400 leading-relaxed">
            Connect a repo and every push is built into a container image, pushed to your registry and deployed to ECS Fargate on AWS (in your own account with Bring Your Own Cloud), with the logs streaming live.
          </p>
        </div>

        {/* Product card with art banner */}
        <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0A0A0A] overflow-hidden">
          <div className="relative aspect-[8/3] bg-black overflow-hidden">
            <img src={flowArt} alt="Commit dots flowing along a dotted line through three containers to a cloud" draggable={false} className="absolute inset-0 w-full h-full object-cover select-none" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
          </div>

          <div className="px-5 sm:px-6 pb-6 -mt-4 relative">
            <div className="rounded-2xl border border-white/10 bg-[#111] overflow-hidden">
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 font-mono text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-gold animate-pulse shrink-0" />
                  <span className="text-ivory truncate">acme/storefront</span>
                </div>
                <span className="px-2.5 py-1 rounded-full border border-white/10 text-neutral-400">Sample run</span>
              </div>
              <ul className="px-2 py-2">
                {stages.map((stg) => (
                  <li
                    key={stg.id}
                    onClick={() => setActiveStage(stg.id)}
                    className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 cursor-pointer font-mono text-xs transition-colors ${
                      activeStage === stg.id ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold border ${
                          stg.status === 'COMPLETE'
                            ? 'bg-white/5 text-neutral-300 border-white/10'
                            : 'bg-gold/15 text-gold border-gold/40'
                        }`}
                      >
                        {stg.status === 'COMPLETE' ? '✓' : stg.id}
                      </span>
                      <span className="text-neutral-200 text-sm font-body-md">{stg.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-neutral-500">{stg.time}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[10px] ${
                          stg.status === 'ACTIVE' ? 'bg-gold/10 text-gold border-gold/30' : 'border-white/10 text-neutral-400'
                        }`}
                      >
                        {stg.status === 'ACTIVE' ? 'Running' : 'Passed'}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
