import React from 'react';
import { Card } from '../ui/Card';

type Status = 'passed' | 'running' | 'queued';

const steps: { name: string; time: string; status: Status }[] = [
  { name: 'Clone repository', time: '2s', status: 'passed' },
  { name: 'Install and test', time: '41s', status: 'passed' },
  { name: 'Build container image', time: '58s', status: 'passed' },
  { name: 'Push to ECR', time: '12s', status: 'passed' },
  { name: 'Deploy to ECS Fargate', time: 'running', status: 'running' },
];

const logs = [
  ['12:04:09', 'Image tagged 4f8a2c and pushed to ECR'],
  ['12:04:11', 'Registering task definition, revision 7'],
  ['12:04:14', 'Starting 2 tasks in your AWS account'],
  ['12:04:21', 'Waiting for health check on /healthz'],
];

const chip: Record<Status, string> = {
  passed: 'bg-success/10 text-success border-success/20',
  running: 'bg-gold/10 text-gold border-gold/30',
  queued: 'bg-white/5 text-neutral-500 border-white/10',
};
const label: Record<Status, string> = { passed: 'Passed', running: 'Running', queued: 'Queued' };

export const PipelineRunCard: React.FC = () => (
  <Card className="w-full max-w-3xl mx-auto mt-16 text-left overflow-hidden hover:border-white/10">
    <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 font-mono text-xs">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-2 h-2 rounded-full bg-gold animate-pulse shrink-0" />
        <span className="text-ivory truncate">acme/storefront</span>
        <span className="text-neutral-500 hidden sm:inline">main · 4f8a2c</span>
      </div>
      <span className="px-2.5 py-1 rounded-full border border-white/10 text-neutral-400">Sample run</span>
    </div>

    <ul className="px-5 py-2">
      {steps.map((s) => (
        <li key={s.name} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
          <span className="font-body-md text-sm text-neutral-200">{s.name}</span>
          <span className="flex items-center gap-3 font-mono text-xs">
            <span className="text-neutral-500">{s.time === 'running' ? '' : s.time}</span>
            <span className={`px-2.5 py-0.5 rounded-full border ${chip[s.status]}`}>{label[s.status]}</span>
          </span>
        </li>
      ))}
    </ul>

    <div className="mx-5 mb-5 rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-[11px] leading-relaxed">
      {logs.map(([t, line]) => (
        <div key={t} className="flex gap-3 text-neutral-400">
          <span className="text-neutral-600">{t}</span>
          <span>{line}</span>
        </div>
      ))}
    </div>
  </Card>
);
