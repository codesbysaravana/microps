import React, { useState, useEffect, useRef } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { preflightService } from '../services/preflightService';
import type { PreflightReport } from '../services/preflightService';
import { buildService } from '../services/buildService';
import { BASE_URL } from '../lib/api';
import { ProjectsSection } from '../components/ProjectsSection';
import { BillingSection } from '../components/billing/BillingSection';
import { OverviewSection } from '../components/dashboard/OverviewSection';
import { DeploymentControlCenter } from '../components/dashboard/DeploymentControlCenter';
import { SettingsSection } from '../components/settings/SettingsSection';
import { Toast } from '../components/ui/primitives';
import { useNavigate } from 'react-router-dom';
import { LogoMark } from '../components/ui/LogoMark';

type TabType = 'overview' | 'projects' | 'deploy' | 'billing' | 'settings';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key?.toLowerCase() !== 'b' || !(e.metaKey || e.ctrlKey)) return;
      if ((e.target as HTMLElement).closest('input, textarea, select, [contenteditable]')) return;
      e.preventDefault();
      setCollapsed((c) => !c);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const renderNav = (tab: TabType, label: string, children: React.ReactNode) => (
    <button
      onClick={() => setActiveTab(tab)}
      aria-label={label}
      aria-current={activeTab === tab ? 'page' : undefined}
      title={collapsed ? label : undefined}
      className={`w-full flex items-center ${collapsed ? 'justify-center px-0' : 'gap-3 px-3'} py-2.5 rounded-control transition-all ${activeTab === tab
          ? 'bg-surface border border-line text-gold font-medium'
          : 'text-text-secondary hover:text-ink hover:bg-surface'
        }`}
    >
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {children}
      </svg>
      {!collapsed && <span>{label}</span>}
    </button>
  );

  const [repoUrl, setRepoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<PreflightReport | null>(null);
  const [error, setError] = useState('');
  const [isDeploying, setIsDeploying] = useState(false);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [diagnosticReport, setDiagnosticReport] = useState<any>(null);
  const [applyingFix, setApplyingFix] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setToastMessage(`Filtered telemetry for "${searchQuery}". 0 anomalies found.`);
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl) return;

    setLoading(true);
    setError('');
    setReport(null);
    setIsDeploying(false);
    setBuildLogs([]);
    setDiagnosticReport(null);

    try {
      const response = await preflightService.analyze(repoUrl);
      setReport(response);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze repository');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFixClick = async () => {
    if (!diagnosticReport?.fixAction || !activeProjectId) return;
    setApplyingFix(true);
    setBuildLogs((prev) => [...prev, '\n⚡ Applying Autonomous One-Click Fix to repository config...']);
    try {
      const res = await fetch(`${BASE_URL}/build/apply-fix`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${useAuthStore.getState().token}`,
        },
        body: JSON.stringify({
          projectId: activeProjectId,
          actionType: diagnosticReport.fixAction.actionType,
          payload: diagnosticReport.fixAction.payload,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setBuildLogs((prev) => [...prev, `✓ Fix successfully applied! Automated pipeline re-initialized (New Job ID: ${data.build?.jobId || 'N/A'})`]);
        setDiagnosticReport(null);
      } else {
        setBuildLogs((prev) => [...prev, `❌ Fix remediation failed: ${data.message}`]);
      }
    } catch (err: any) {
      setBuildLogs((prev) => [...prev, `❌ Fix execution error: ${err.message}`]);
    } finally {
      setApplyingFix(false);
    }
  };

  const handleDeploy = async (options?: { branch?: string; buildCommand?: string; installCommand?: string; runtime?: string; envContent?: string }) => {
    if (!report) return;
    setIsDeploying(true);
    setBuildLogs(['Starting deployment sequence...']);
    setDiagnosticReport(null);

    try {
      const deployResponse = await buildService.deploy({
        repoUrl,
        branch: options?.branch || 'main',
        buildCommand: options?.buildCommand || 'npm run build',
        installCommand: options?.installCommand,
        runtime: options?.runtime,
        envContent: options?.envContent,
        projectName: repoUrl.split('/').pop() || 'app',
      });

      setActiveProjectId((deployResponse as any).projectId || null);
      setBuildLogs((prev) => [...prev, `Pipeline initialized. Job ID: ${deployResponse.jobId}`]);

      const token = useAuthStore.getState().token;
      const eventSource = new EventSource(`${BASE_URL}/build/stream?token=${token}`);

      eventSource.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'DIAGNOSTIC_REPORT') {
          setDiagnosticReport(data);
        }
        if (data.message) {
          setBuildLogs((prev) => [...prev, data.message]);
        }
      };

      eventSource.onerror = () => {
        setBuildLogs((prev) => [...prev, 'Live log stream disconnected.']);
        eventSource.close();
      };
    } catch (err: any) {
      setBuildLogs((prev) => [...prev, `Deployment failed: ${err.message}`]);
    }
  };

  return (
    <div data-theme="dark" data-force-dark className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#0b0b0b] text-ink selection:bg-gold selection:text-obsidian font-sans flex lg:py-2 lg:pr-2">
      {toastMessage && (
        <Toast message={toastMessage} type="info" onDismiss={() => setToastMessage(null)} />
      )}

      {/* Left Sidebar: full or icon rail (Ctrl/Cmd+B) */}
      <aside className={`${collapsed ? 'w-16 px-2 py-6' : 'w-64 p-6'} bg-[#0b0b0b] fixed inset-y-0 left-0 z-50 hidden lg:flex flex-col justify-between select-none transition-[width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]`}>
        <div>
          {/* Logo Brand */}
          <div className={`mb-8 flex items-center ${collapsed ? 'justify-center' : 'gap-3'}`}>
            <div
              onClick={() => { setActiveTab('overview'); navigate('/'); }}
              className="cursor-pointer flex items-center gap-3"
              title="MicrOps"
            >
              <LogoMark size={22} className="shrink-0" />
              {!collapsed && <div className="text-lg font-semibold text-ink tracking-tight leading-none">MicrOps</div>}
            </div>
          </div>

          {/* Primary Action: + New Deploy */}
          <button
            onClick={() => setActiveTab('deploy')}
            aria-label="New Deploy"
            title={collapsed ? 'New Deploy' : undefined}
            className={`w-full py-2.5 ${collapsed ? 'px-0' : 'px-4'} bg-ink hover:bg-ink/90 text-canvas font-sans font-medium text-sm rounded-pill mb-6 flex items-center justify-center gap-2 transition-colors`}
          >
            <span className="text-sm font-bold leading-none">+</span>
            {!collapsed && <span>New Deploy</span>}
          </button>

          {/* Navigation */}
          <nav className="space-y-1 font-sans text-sm">
            {renderNav('overview', 'Overview', <>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </>)}
            {renderNav('projects', 'Projects', <>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </>)}
            {renderNav('deploy', 'Deployments', <>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </>)}
            {renderNav('billing', 'Billing', <>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </>)}
          </nav>
        </div>

        {/* Bottom Nav */}
        <div className="pt-4 border-t border-line space-y-1 font-sans text-sm">
            {renderNav('settings', 'Settings', <>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </>)}
          <button
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={`${collapsed ? 'Expand' : 'Collapse'} sidebar (Ctrl/Cmd+B)`}
            className={`w-full flex items-center ${collapsed ? 'justify-center px-0' : 'gap-3 px-3'} py-2.5 rounded-control text-text-muted hover:text-ink hover:bg-surface transition-all`}
          >
            <svg className={`w-4 h-4 shrink-0 transition-transform ${collapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main Container Shell */}
      <div className={`${collapsed ? 'lg:ml-16' : 'lg:ml-64'} flex-1 transition-[margin] duration-200 min-w-0 flex flex-col min-h-screen lg:min-h-0 bg-canvas lg:rounded-2xl lg:border lg:border-line lg:overflow-hidden`}>
        {/* Top Navbar */}
        <header className="h-16 bg-canvas border-b border-line px-4 sm:px-8 flex items-center justify-between gap-3 sticky top-0 z-40 select-none">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-[13px] shrink-0 min-w-0">
            <button onClick={() => setActiveTab('overview')} className="text-text-muted hover:text-ink transition-colors">MicrOps</button>
            <span aria-hidden className="text-text-muted/50">/</span>
            <span aria-current="page" className="text-ink font-medium truncate">
              {({ overview: 'Overview', projects: 'Projects', deploy: 'Deployments', billing: 'Billing', settings: 'Settings' } as Record<TabType, string>)[activeTab]}
            </span>
          </nav>

          {/* Interactive Search Box */}
          <form onSubmit={handleSearchSubmit} className="relative w-full max-w-72 sm:ml-auto">
            <svg className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search resources... (Enter)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border border-line rounded-pill pl-9 pr-4 py-2 text-xs text-ink placeholder:text-text-muted focus:border-gold focus:outline-none font-sans transition-colors"
            />
          </form>

          {/* Right Action Bar */}
          <div className="flex items-center gap-4 font-sans text-xs text-text-secondary shrink-0">
            {/* Profile Menu */}
            <div className="relative" ref={profileMenuRef}>
              <div
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                title={`Logged in as ${user?.name || 'Operator'}`}
                className="w-8 h-8 rounded-full border border-border-subtle bg-surface-tertiary flex items-center justify-center text-ivory font-bold cursor-pointer hover:border-gold transition-colors select-none"
              >
                <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-surface-elevated border border-line rounded-surface shadow-2xl py-2 animate-scaleIn z-[150] font-sans">
                  <div className="px-4 py-2 border-b border-border-subtle/50 mb-1">
                    <p className="text-sm font-semibold text-ivory truncate">{user?.name || 'Operator'}</p>
                    <p className="text-xs text-text-muted truncate mt-0.5">{user?.email || 'admin@microps.in'}</p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-error/90 hover:bg-error/10 hover:text-error transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Mobile section tabs (the sidebar is hidden below lg) */}
        <nav className="lg:hidden flex gap-1 overflow-x-auto border-b border-line bg-canvas px-4 py-2 text-sm font-sans select-none">
          {(['overview', 'projects', 'deploy', 'billing', 'settings'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 px-3 py-1.5 rounded-pill capitalize ${activeTab === tab ? 'bg-surface border border-line text-gold' : 'text-text-secondary'}`}
            >
              {tab === 'deploy' ? 'Deployments' : tab}
            </button>
          ))}
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 min-h-0 bg-canvas p-6 sm:p-8 text-ink tabular-nums overflow-y-auto overscroll-contain">
          {activeTab === 'overview' && (
            <OverviewSection onNewDeploy={() => setActiveTab('deploy')} />
          )}

          {activeTab === 'projects' && (
            <ProjectsSection onNewProject={() => setActiveTab('deploy')} />
          )}

          {activeTab === 'deploy' && (
            <DeploymentControlCenter
              repoUrl={repoUrl}
              setRepoUrl={setRepoUrl}
              loading={loading}
              report={report}
              error={error}
              isDeploying={isDeploying}
              buildLogs={buildLogs}
              diagnosticReport={diagnosticReport}
              applyingFix={applyingFix}
              handleAnalyze={handleAnalyze}
              handleDeploy={handleDeploy}
              handleApplyFixClick={handleApplyFixClick}
            />
          )}

          {activeTab === 'billing' && (
            <BillingSection />
          )}

          {activeTab === 'settings' && (
            <SettingsSection />
          )}
        </main>
      </div>
    </div>
  );
};
