import React, { useMemo } from 'react';

interface PipelineStep {
  name: string;
  status: 'done' | 'active' | 'error' | 'pending';
  duration: string;
}

interface PipelineViewProps {
  isDeploying: boolean;
  diagnosticReport: any;
  buildLogs?: string[];
}

export const PipelineView: React.FC<PipelineViewProps> = ({
  isDeploying,
  diagnosticReport,
  buildLogs = [],
}) => {
  const steps: PipelineStep[] = useMemo(() => {
    const fullLogText = buildLogs.join(' ').toLowerCase();
    const hasError =
      !!diagnosticReport ||
      buildLogs.some(
        (l) =>
          l.toLowerCase().includes('error') ||
          l.toLowerCase().includes('failed') ||
          l.includes('❌')
      );

    // Identify milestones from real build logs
    const hasPreflightStart =
      isDeploying ||
      fullLogText.includes('starting deployment sequence') ||
      fullLogText.includes('pre-flight intelligence scanner');
    const hasPreflightDone =
      fullLogText.includes('scanner result: passed') ||
      fullLogText.includes('starting build stage') ||
      fullLogText.includes('queued for build worker') ||
      fullLogText.includes('initializing workspace');

    const hasBuildStart =
      hasPreflightDone &&
      (fullLogText.includes('starting build stage') ||
        fullLogText.includes('queued for build worker') ||
        fullLogText.includes('initializing workspace'));
    const hasBuildDone =
      fullLogText.includes('building docker image') ||
      fullLogText.includes('logging into aws ecr') ||
      fullLogText.includes('build successful');

    const hasContainerizeStart = fullLogText.includes('building docker image');
    const hasContainerizeDone =
      fullLogText.includes('logging into aws ecr') ||
      fullLogText.includes('tagging image') ||
      fullLogText.includes('pushing image');

    const hasPushStart =
      fullLogText.includes('logging into aws ecr') ||
      fullLogText.includes('tagging image') ||
      fullLogText.includes('pushing image');
    const hasPushDone =
      fullLogText.includes('cleaning up') ||
      fullLogText.includes('build & push completed successfully') ||
      fullLogText.includes('ecs deployment started');

    const hasProvisionStart =
      fullLogText.includes('ecs deployment started') ||
      fullLogText.includes('cleaning up');
    const hasProvisionDone =
      fullLogText.includes('network routing configured') ||
      fullLogText.includes('service updated successfully') ||
      fullLogText.includes('create service') ||
      fullLogText.includes('deployed successfully');

    const hasDeployStart =
      hasProvisionDone ||
      fullLogText.includes('update service') ||
      fullLogText.includes('create service') ||
      fullLogText.includes('network routing configured');
    const hasDeployDone =
      fullLogText.includes('service updated successfully') ||
      fullLogText.includes('app live at') ||
      fullLogText.includes('deployed successfully');

    const hasComplete =
      fullLogText.includes('deployed successfully') ||
      fullLogText.includes('service updated successfully') ||
      fullLogText.includes('app live at');

    // Helper to compute step status
    const getStatus = (
      isStarted: boolean,
      isDone: boolean,
      isNextStarted: boolean
    ): 'done' | 'active' | 'error' | 'pending' => {
      if (hasError && isStarted && !isDone) return 'error';
      if (hasError && !isStarted) return 'pending';
      if (isDone) return 'done';
      if (isStarted || (hasError && isNextStarted)) return hasError ? 'error' : 'active';
      return 'pending';
    };

    // No logs yet and not deploying: nothing has run, so every step is pending.
    if (!isDeploying && buildLogs.length === 0) {
      return ['Pre-flight', 'Build', 'Containerize', 'Push', 'Provision', 'Deploy', 'Health', 'Traffic', 'Complete'].map(
        (name): PipelineStep => ({ name, status: 'pending', duration: '-' })
      );
    }

    const preflightStatus = getStatus(hasPreflightStart, hasPreflightDone, hasBuildStart);
    const buildStatus = getStatus(hasBuildStart || hasPreflightDone, hasBuildDone, hasContainerizeStart);
    const containerizeStatus = getStatus(hasContainerizeStart || hasBuildDone, hasContainerizeDone, hasPushStart);
    const pushStatus = getStatus(hasPushStart || hasContainerizeDone, hasPushDone, hasProvisionStart);
    const provisionStatus = getStatus(hasProvisionStart || hasPushDone, hasProvisionDone, hasDeployStart);
    const deployStatus = getStatus(hasDeployStart || hasProvisionDone, hasDeployDone, hasComplete);
    const healthStatus = getStatus(hasDeployStart, hasComplete, hasComplete);
    const trafficStatus = getStatus(hasProvisionDone, hasComplete, hasComplete);
    const completeStatus = hasComplete ? 'done' : hasError ? 'error' : 'pending';

    return [
      { name: 'Pre-flight', status: preflightStatus, duration: preflightStatus === 'done' ? 'Done' : preflightStatus === 'active' ? 'Running...' : '-' },
      { name: 'Build', status: buildStatus, duration: buildStatus === 'done' ? 'Done' : buildStatus === 'active' ? 'Compiling...' : '-' },
      { name: 'Containerize', status: containerizeStatus, duration: containerizeStatus === 'done' ? 'Done' : containerizeStatus === 'active' ? 'Packaging...' : '-' },
      { name: 'Push', status: pushStatus, duration: pushStatus === 'done' ? 'Done' : pushStatus === 'active' ? 'Pushing ECR...' : '-' },
      { name: 'Provision', status: provisionStatus, duration: provisionStatus === 'done' ? 'Done' : provisionStatus === 'active' ? 'Allocating ECS...' : '-' },
      { name: 'Deploy', status: deployStatus, duration: deployStatus === 'done' ? 'Done' : deployStatus === 'active' ? 'Updating Task...' : '-' },
      { name: 'Health', status: healthStatus, duration: healthStatus === 'done' ? 'Done' : healthStatus === 'active' ? 'Probing...' : '-' },
      { name: 'Traffic', status: trafficStatus, duration: trafficStatus === 'done' ? 'Done' : trafficStatus === 'active' ? 'Routing ALB...' : '-' },
      { name: 'Complete', status: completeStatus, duration: completeStatus === 'done' ? 'Live' : '-' },
    ];
  }, [buildLogs, isDeploying, diagnosticReport]);

  const getCardStyles = (status: PipelineStep['status']) => {
    switch (status) {
      case 'done':
        return 'bg-surface border-line-strong text-ink';
      case 'active':
        return 'bg-surface border-gold text-ink';
      case 'error':
        return 'bg-error/10 border-error text-ink';
      case 'pending':
      default:
        return 'bg-canvas border-line text-text-muted opacity-60';
    }
  };

  return (
    <div className="bg-surface border border-line rounded-surface p-6 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-base text-ink font-semibold">
            Execution Pipeline
          </h3>
          {isDeploying && !diagnosticReport && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-gold/10 text-gold border border-gold/30">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-gold"></span>
              </span>
              LIVE
            </span>
          )}
        </div>
        <span className="font-mono text-xs text-text-muted">
          {steps.filter((s) => s.status === 'done').length} / {steps.length} Steps Completed
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5 font-sans text-[11px]">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-control border flex flex-col justify-between min-h-[76px] transition-all duration-300 ease-out ${getCardStyles(
              step.status
            )}`}
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="font-bold truncate text-[12px] tracking-tight">
                {step.name}
              </span>
              <div className="shrink-0 flex items-center">
                {step.status === 'done' && (
                  <span className="w-4 h-4 rounded-full bg-success/20 text-success flex items-center justify-center text-[10px] font-bold">
                    ✓
                  </span>
                )}
                {step.status === 'active' && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
                  </span>
                )}
                {step.status === 'error' && (
                  <span className="w-4 h-4 rounded-full bg-error/20 text-error flex items-center justify-center text-[10px] font-bold">
                    ✕
                  </span>
                )}
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-[10px] font-semibold opacity-75 truncate">
                {step.duration}
              </span>
              {step.status === 'active' && (
                <span className="text-[9px] uppercase tracking-wider text-gold font-bold">
                  Active
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
