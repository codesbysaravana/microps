import React from 'react';
import { StatusBadge } from '../ui/primitives';

interface DeployHeaderProps {
  repoUrl: string;
  viewMode: 'config' | 'execution';
  setViewMode: (mode: 'config' | 'execution') => void;
  isDeploying: boolean;
  diagnosticReport: any;
}

export const DeployHeader: React.FC<DeployHeaderProps> = ({
  repoUrl,
  viewMode,
  setViewMode,
  isDeploying,
  diagnosticReport,
}) => {
  const repoName = repoUrl ? repoUrl.split('/').pop() || 'Deployment' : 'New Deployment';

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
      <div>
        <div className="flex items-center gap-2 text-[10px] font-eyebrow text-text-muted uppercase tracking-widest mb-1">
          <span>Deployments</span>
          <span className="text-border-subtle">/</span>
          <span className="text-gold">{viewMode === 'config' ? 'Configure' : 'Execute'}</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[26px] leading-tight text-ink font-semibold tracking-[-0.02em]">
            {repoName}
          </h1>
          {isDeploying && <StatusBadge status="deploying" />}
          {diagnosticReport && <StatusBadge status="failed" label="Build Failed" />}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center bg-surface rounded-pill border border-line p-1 font-sans text-sm">
        <button
          onClick={() => setViewMode('config')}
          className={`px-4 py-1.5 rounded-pill transition-all ${
            viewMode === 'config'
              ? 'bg-ink text-canvas font-medium'
              : 'text-text-secondary hover:text-ink'
          }`}
        >
          Configure
        </button>
        <button
          onClick={() => setViewMode('execution')}
          className={`px-4 py-1.5 rounded-pill transition-all ${
            viewMode === 'execution'
              ? 'bg-ink text-canvas font-medium'
              : 'text-text-secondary hover:text-ink'
          }`}
        >
          Execution
        </button>
      </div>
    </div>
  );
};
