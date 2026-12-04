import React, { useState, useEffect } from 'react';
import { Card, StatCard, Toast } from '../ui/primitives';
import { dashboardService, type DashboardOverviewData } from '../../services/dashboardService';

export interface OverviewSectionProps {
  onNewDeploy?: () => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({ onNewDeploy }) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [overviewData, setOverviewData] = useState<DashboardOverviewData | null>(null);

  useEffect(() => {
    dashboardService
      .getOverview()
      .then((res) => {
        if (res) {
          setOverviewData(res);
        }
      })
      .catch((err) => {
        console.error('Failed to fetch dashboard overview:', err);
      });
  }, []);

  const totalProjects = overviewData?.totalProjects ?? 0;
  const hasData = overviewData !== null;
  const buildUsed = overviewData?.buildMinutes.used ?? 0;
  const buildLimit = overviewData?.buildMinutes.limit ?? 0;
  const bandwidthUsed = overviewData?.bandwidthGb.used ?? 0;
  const bandwidthLimit = overviewData?.bandwidthGb.limit ?? 0;
  const pct = (u: number, l: number) => (l > 0 ? `${Math.round((u / l) * 100)}% USED` : undefined);

  return (
    <div className="w-full space-y-8 animate-fadeIn">
      {toastMessage && (
        <Toast message={toastMessage} type="info" onDismiss={() => setToastMessage(null)} />
      )}

      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border-subtle">
        <div>
          <h1 className="text-xl font-headline-md font-semibold text-ivory tracking-tight">
            Overview
          </h1>
          <p className="text-xs text-text-secondary font-mono mt-0.5">
            Your projects and recorded usage.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onNewDeploy}
            className="px-4 py-2 bg-gold hover:bg-gold-hover text-obsidian font-mono text-xs font-bold uppercase tracking-wider rounded-lg transition-all"
          >
            + Deploy Microservice
          </button>
        </div>
      </div>

      {/* 4 Metric Cards Grid using StatCard Primitives with True Backend Data */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          label="Total Managed Projects"
          value={totalProjects.toString()}
          footer={
            <div className="flex justify-between text-xs font-mono text-text-muted">
              <span>Projects you have created</span>
            </div>
          }
        />

        <StatCard
          label="Build Minutes Consumed"
          value={hasData ? `${buildUsed}m` : '-'}
          status={buildLimit > 0 && buildUsed > buildLimit * 0.8 ? 'warning' : 'neutral'}
          statusText={pct(buildUsed, buildLimit)}
          footer={
            <div className="flex justify-between text-xs font-mono text-text-muted pt-1">
              <span>Recorded usage</span>
              <span>{buildLimit > 0 ? `${buildLimit}m limit (not enforced)` : 'No limit set'}</span>
            </div>
          }
        />

        <StatCard
          label="Egress Bandwidth"
          value={hasData ? `${bandwidthUsed} GB` : '-'}
          status={bandwidthLimit > 0 && bandwidthUsed > bandwidthLimit * 0.8 ? 'warning' : 'neutral'}
          statusText={pct(bandwidthUsed, bandwidthLimit)}
          footer={
            <div className="flex justify-between text-xs font-mono text-text-muted pt-1">
              <span>Recorded usage</span>
              <span>{bandwidthLimit > 0 ? `${bandwidthLimit} GB limit (not enforced)` : 'No limit set'}</span>
            </div>
          }
        />
      </div>

      {/* Active Workloads & AI Insights Grid */}
      <div className="grid grid-cols-1 gap-6">
        {/* Active Workloads List (2 Cols) */}
        <Card className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-border-subtle">
              <div>
                <h3 className="font-headline-md text-base text-ivory font-semibold">Recent projects</h3>
                <p className="text-xs text-text-secondary font-mono">Your five most recent projects</p>
              </div>
            </div>

            <div className="space-y-4">
              {overviewData && overviewData.recentProjects.length > 0 ? (
                overviewData.recentProjects.map((proj) => (
                  <div key={proj.id} className="p-4 rounded-xl bg-surface-elevated border border-border-subtle space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-mono text-sm font-bold text-ivory flex items-center gap-2">
                          <span>{proj.name}</span>
                          {proj.live_url && (
                            <a href={proj.live_url} target="_blank" rel="noopener noreferrer" className="text-gold text-xs underline font-normal hover:text-gold-hover">
                              {proj.live_url} ↗
                            </a>
                          )}
                        </div>
                        <div className="font-mono text-xs text-text-muted">{proj.repo_url} ({proj.branch || 'main'})</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between px-2 pt-2 font-mono text-[11px] text-text-muted">
                      <span>Runtime: {proj.language || 'Node/Docker'}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-text-muted font-mono text-xs">
                  No projects yet. Click "+ Deploy Microservice" to deploy your first one.
                </div>
              )}
            </div>
          </div>
        </Card>

      </div>
    </div>
  );
};
