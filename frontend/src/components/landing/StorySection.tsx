import React, { useEffect, useRef, useState } from 'react';
import { Card, SectionHeader } from '../ui/Card';

const steps = [
  {
    title: 'Connect your repo.',
    text: 'Sign in with GitHub, pick a repository and branch. MicrOps detects the runtime, so there is no pipeline file to write.',
    lines: [
      ['repo', 'acme/storefront'],
      ['branch', 'main'],
      ['runtime', 'Node.js 20 (detected)'],
      ['trigger', 'push to main'],
    ],
    badge: 'Connected',
  },
  {
    title: 'Build and test.',
    text: 'Every push is installed, tested and built into a container image. Build output streams to your screen as it runs.',
    lines: [
      ['12:03:02', 'npm ci'],
      ['12:03:31', 'npm test: 48 passed'],
      ['12:03:58', 'docker build -t storefront:4f8a2c'],
      ['12:04:09', 'Image pushed to ECR'],
    ],
    badge: 'Passed',
  },
  {
    title: 'Deploy to AWS.',
    text: 'The image runs on ECS Fargate. Use Bring Your Own Cloud to run it in your own AWS account. You can see the deploy steps and health checks live.',
    lines: [
      ['cluster', 'storefront-prod'],
      ['tasks', '2 running, 0 pending'],
      ['health', 'GET /healthz returned 200'],
      ['region', 'ap-south-1'],
    ],
    badge: 'Live',
  },
];

export const StorySection: React.FC = () => {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight / 2;
      let best = 0;
      let bestDist = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const s = steps[active];

  return (
    <section id="how-it-works" className="py-24 px-6 sm:px-12 max-w-6xl mx-auto border-t border-white/10">
      <SectionHeader
        chip="How it works"
        title="From repo to running, in three steps."
        subtitle="Scroll to follow one deploy from the first click to a live service."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          {steps.map((st, i) => (
            <div
              key={st.title}
              data-i={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="min-h-[50vh] flex flex-col justify-center border-t border-white/10 first:border-t-0"
            >
              <h3
                className={`font-body-md text-2xl sm:text-3xl font-semibold transition-colors duration-300 ${
                  active === i ? 'text-ivory' : 'text-neutral-600'
                }`}
              >
                {st.title}
              </h3>
              <p
                className={`mt-3 max-w-md font-body-md text-base leading-relaxed transition-opacity duration-300 ${
                  active === i ? 'opacity-100 text-neutral-400' : 'opacity-70 lg:opacity-0 text-neutral-400'
                }`}
              >
                {st.text}
              </p>
            </div>
          ))}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-32">
            <Card className="p-6 hover:border-white/10">
              <div className="flex items-center justify-between mb-5 font-mono text-xs">
                <span className="text-neutral-500">Step {active + 1} of 3 · sample</span>
                <span className="px-2.5 py-0.5 rounded-full border border-gold/30 bg-gold/10 text-gold">{s.badge}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs space-y-2 min-h-[160px]">
                {s.lines.map(([k, v]) => (
                  <div key={k + v} className="flex gap-4">
                    <span className="w-20 shrink-0 text-neutral-600">{k}</span>
                    <span className="text-neutral-300">{v}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
