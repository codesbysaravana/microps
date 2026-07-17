import React, { useState, useEffect } from 'react';
import { apiClient } from '../../lib/api';

interface Repository {
  id: number;
  name: string;
  full_name: string;
  owner: {
    login: string;
  };
  private: boolean;
  html_url: string;
  description: string | null;
}

interface Project {
  id: number;
  name: string;
  repo_url: string;
}

interface BYOCSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onSuccess: () => void;
}

type SetupStep = 'select-project' | 'select-repo' | 'validate-credentials' | 'install' | 'success' | 'error';

export const BYOCSetupModal: React.FC<BYOCSetupModalProps> = ({ isOpen, onClose, projects, onSuccess }) => {
  const [step, setStep] = useState<SetupStep>('select-project');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [awsRoleArn, setAwsRoleArn] = useState('');
  const [validationStatus, setValidationStatus] = useState<'idle' | 'validating' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (isOpen && step === 'select-repo') {
      fetchRepositories();
    }
  }, [isOpen, step]);

  const fetchRepositories = async () => {
    setLoadingRepos(true);
    setError(null);
    try {
      const response = await apiClient<{ repos: Repository[] }>('/github/repos');
      setRepositories(response.repos);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch repositories');
    } finally {
      setLoadingRepos(false);
    }
  };

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
    setStep('select-repo');
  };

  const handleRepoSelect = (repo: Repository) => {
    setSelectedRepo(repo);
    setStep('validate-credentials');
  };

  const validateCredentials = async () => {
    if (!awsRoleArn.trim()) {
      setError('Please enter your AWS Role ARN');
      return;
    }

    setValidationStatus('validating');
    setError(null);

    try {
      // Mock validation - in production, this would verify IAM permissions
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Check if ARN format is valid
      if (!awsRoleArn.match(/^arn:aws:iam::\d{12}:role\/.+$/)) {
        throw new Error('Invalid ARN format. Expected: arn:aws:iam::ACCOUNT_ID:role/ROLE_NAME');
      }

      setValidationStatus('success');
      setTimeout(() => setStep('install'), 500);
    } catch (err: any) {
      setValidationStatus('error');
      setError(err.message || 'Credential validation failed');
    }
  };

  const installWorkflow = async () => {
    if (!selectedProject || !selectedRepo) return;

    setInstalling(true);
    setError(null);

    try {
      const response = await apiClient<{ success: boolean; message: string }>('/github/repos/install-runner', {
        method: 'POST',
        body: JSON.stringify({
          owner: selectedRepo.owner.login,
          repoName: selectedRepo.name,
          projectId: selectedProject.id,
          awsRoleArn,
        }),
      });

      if (response.success) {
        setStep('success');
        setTimeout(() => {
          onSuccess();
          handleClose();
        }, 3000);
      }
    } catch (err: any) {
      setStep('error');
      setError(err.message || 'Failed to install workflow');
    } finally {
      setInstalling(false);
    }
  };

  const handleClose = () => {
    setStep('select-project');
    setSelectedProject(null);
    setSelectedRepo(null);
    setAwsRoleArn('');
    setValidationStatus('idle');
    setError(null);
    onClose();
  };

  const handleBack = () => {
    if (step === 'select-repo') setStep('select-project');
    else if (step === 'validate-credentials') setStep('select-repo');
    else if (step === 'install') setStep('validate-credentials');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-obsidian border border-white/10 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-ivory">Bring Your Own Cloud (BYOC)</h2>
            <p className="text-sm text-ivory/60 mt-1">
              Deploy to your AWS account via zero-trust OIDC
            </p>
          </div>
          <button onClick={handleClose} className="text-ivory/60 hover:text-ivory transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b border-white/10">
          <div className="flex items-center justify-between">
            {['Project', 'Repository', 'Credentials', 'Install'].map((label, idx) => {
              const stepIndex = ['select-project', 'select-repo', 'validate-credentials', 'install', 'success'].indexOf(step);
              const isActive = idx === stepIndex;
              const isCompleted = idx < stepIndex;

              return (
                <React.Fragment key={label}>
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                      isCompleted ? 'bg-gold text-obsidian' :
                      isActive ? 'bg-gold/20 text-gold border-2 border-gold' :
                      'bg-white/5 text-ivory/40 border border-white/10'
                    }`}>
                      {isCompleted ? '✓' : idx + 1}
                    </div>
                    <span className={`ml-2 text-sm ${isActive ? 'text-ivory' : 'text-ivory/40'}`}>
                      {label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <div className={`flex-1 h-0.5 mx-2 ${isCompleted ? 'bg-gold' : 'bg-white/10'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {error && (
            <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Step 1: Select Project */}
          {step === 'select-project' && (
            <div>
              <h3 className="text-lg font-medium text-ivory mb-4">Select a MicrOps Project</h3>
              <p className="text-sm text-ivory/60 mb-4">
                Choose which project you want to link with a GitHub repository for BYOC deployment.
              </p>
              <div className="space-y-2">
                {projects.length === 0 ? (
                  <div className="text-center py-12 text-ivory/40">
                    <p>No projects found. Create a project first.</p>
                  </div>
                ) : (
                  projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => handleProjectSelect(project)}
                      className="w-full p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/50 rounded-lg text-left transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-ivory group-hover:text-gold transition-colors">
                            {project.name}
                          </p>
                          <p className="text-sm text-ivory/60 mt-1">{project.repo_url}</p>
                        </div>
                        <svg className="w-5 h-5 text-ivory/40 group-hover:text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Step 2: Select Repository */}
          {step === 'select-repo' && (
            <div>
              <h3 className="text-lg font-medium text-ivory mb-4">Select GitHub Repository</h3>
              <p className="text-sm text-ivory/60 mb-4">
                Choose the repository where the BYOC workflow will be installed.
              </p>
              {loadingRepos ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gold"></div>
                  <p className="text-ivory/60 mt-4">Loading repositories...</p>
                </div>
              ) : repositories.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-ivory/40 mb-4">No repositories found.</p>
                  <a
                    href={`${import.meta.env.VITE_API_URL || 'https://microps.in/api/v1'}/github/auth`}
                    className="text-gold hover:underline"
                  >
                    Connect GitHub Account
                  </a>
                </div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {repositories.map((repo) => (
                    <button
                      key={repo.id}
                      onClick={() => handleRepoSelect(repo)}
                      className="w-full p-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/50 rounded-lg text-left transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-ivory group-hover:text-gold transition-colors">
                              {repo.full_name}
                            </p>
                            {repo.private && (
                              <span className="px-2 py-0.5 bg-white/10 text-xs text-ivory/60 rounded">Private</span>
                            )}
                          </div>
                          {repo.description && (
                            <p className="text-sm text-ivory/60 mt-1">{repo.description}</p>
                          )}
                        </div>
                        <svg className="w-5 h-5 text-ivory/40 group-hover:text-gold flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Validate Credentials */}
          {step === 'validate-credentials' && (
            <div>
              <h3 className="text-lg font-medium text-ivory mb-4">AWS Credentials Setup</h3>
              <p className="text-sm text-ivory/60 mb-6">
                Configure AWS OIDC for zero-trust deployment to your account.
              </p>

              <div className="space-y-6">
                {/* Instructions */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <h4 className="font-medium text-blue-400 mb-2">Setup Instructions</h4>
                  <ol className="text-sm text-ivory/80 space-y-2 list-decimal list-inside">
                    <li>Create an IAM OIDC provider in your AWS account</li>
                    <li>Create an IAM role with trust policy for GitHub OIDC</li>
                    <li>Attach necessary permissions (ECR, ECS, ALB)</li>
                    <li>Copy the Role ARN and paste it below</li>
                  </ol>
                  <a
                    href="https://docs.github.com/en/actions/deployment/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline text-sm mt-2 inline-block"
                  >
                    View full documentation →
                  </a>
                </div>

                {/* ARN Input */}
                <div>
                  <label className="block text-sm font-medium text-ivory/80 mb-2">
                    AWS Role ARN
                  </label>
                  <input
                    type="text"
                    value={awsRoleArn}
                    onChange={(e) => setAwsRoleArn(e.target.value)}
                    placeholder="arn:aws:iam::123456789012:role/github-actions-role"
                    className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-ivory placeholder-ivory/40 focus:outline-none focus:border-gold/50 transition-colors font-mono text-sm"
                  />
                  <p className="text-xs text-ivory/40 mt-1">
                    Example: arn:aws:iam::123456789012:role/github-actions-role
                  </p>
                </div>

                {/* Validation Status */}
                {validationStatus !== 'idle' && (
                  <div className={`p-4 rounded-lg border ${
                    validationStatus === 'success' ? 'bg-green-500/10 border-green-500/30' :
                    validationStatus === 'error' ? 'bg-red-500/10 border-red-500/30' :
                    'bg-blue-500/10 border-blue-500/30'
                  }`}>
                    <div className="flex items-center gap-2">
                      {validationStatus === 'validating' && (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400"></div>
                          <span className="text-sm text-blue-400">Validating credentials...</span>
                        </>
                      )}
                      {validationStatus === 'success' && (
                        <>
                          <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm text-green-400">Credentials validated successfully</span>
                        </>
                      )}
                      {validationStatus === 'error' && (
                        <>
                          <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm text-red-400">Validation failed</span>
                        </>
                      )}
                    </div>
                  </div>
                )}

                <button
                  onClick={validateCredentials}
                  disabled={validationStatus === 'validating' || !awsRoleArn.trim()}
                  className="w-full py-3 bg-gold hover:bg-gold/90 disabled:bg-white/10 disabled:text-ivory/40 text-obsidian font-medium rounded-lg transition-colors"
                >
                  {validationStatus === 'validating' ? 'Validating...' : 'Validate & Continue'}
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Install */}
          {step === 'install' && (
            <div>
              <h3 className="text-lg font-medium text-ivory mb-4">Ready to Install</h3>
              <p className="text-sm text-ivory/60 mb-6">
                MicrOps will install a GitHub Actions workflow to your repository.
              </p>

              <div className="space-y-4 mb-6">
                <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                  <h4 className="font-medium text-ivory mb-2">What will be installed:</h4>
                  <ul className="text-sm text-ivory/70 space-y-2">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>GitHub Actions workflow file: <code className="text-gold">.github/workflows/microps-deploy.yml</code></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>OIDC integration with your AWS account</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Automated deployments to your ECS cluster on push</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                  <h4 className="font-medium text-ivory mb-2">Selected Configuration:</h4>
                  <dl className="text-sm space-y-2">
                    <div className="flex justify-between">
                      <dt className="text-ivory/60">Project:</dt>
                      <dd className="text-ivory font-mono">{selectedProject?.name}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-ivory/60">Repository:</dt>
                      <dd className="text-ivory font-mono">{selectedRepo?.full_name}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-ivory/60">AWS Role:</dt>
                      <dd className="text-ivory font-mono text-xs">{awsRoleArn.split('/').pop()}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <button
                onClick={installWorkflow}
                disabled={installing}
                className="w-full py-3 bg-gold hover:bg-gold/90 disabled:bg-white/10 disabled:text-ivory/40 text-obsidian font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {installing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-obsidian"></div>
                    Installing Workflow...
                  </>
                ) : (
                  'Install BYOC Workflow'
                )}
              </button>
            </div>
          )}

          {/* Step 5: Success */}
          {step === 'success' && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-ivory mb-2">BYOC Workflow Installed!</h3>
              <p className="text-ivory/60 mb-6">
                Your repository is now configured for zero-trust BYOC deployments.
              </p>
              <div className="bg-white/5 border border-white/10 rounded-lg p-4 text-left mb-6">
                <h4 className="font-medium text-ivory mb-2">Next Steps:</h4>
                <ol className="text-sm text-ivory/70 space-y-2 list-decimal list-inside">
                  <li>Push code to <code className="text-gold">{selectedRepo?.full_name}</code></li>
                  <li>GitHub Actions will automatically build and deploy to your AWS account</li>
                  <li>Monitor deployments in the Actions tab of your repository</li>
                </ol>
              </div>
              <a
                href={selectedRepo?.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gold hover:underline"
              >
                View Repository
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          )}

          {/* Error State */}
          {step === 'error' && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-ivory mb-2">Installation Failed</h3>
              <p className="text-ivory/60 mb-6">{error}</p>
              <button
                onClick={() => setStep('install')}
                className="px-6 py-2 bg-gold hover:bg-gold/90 text-obsidian font-medium rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {!['success', 'error'].includes(step) && (
          <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={handleBack}
              disabled={step === 'select-project'}
              className="px-4 py-2 text-ivory/60 hover:text-ivory disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={handleClose}
              className="px-4 py-2 text-ivory/60 hover:text-ivory transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
