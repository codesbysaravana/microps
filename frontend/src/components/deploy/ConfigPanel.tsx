import React, { useState } from 'react';
import { Card, FormField, Input, Select } from '../ui/primitives';

interface ConfigPanelProps {
  onDeploy: (options?: { branch?: string; buildCommand?: string; installCommand?: string; runtime?: string; envContent?: string }) => void;
  isDeploying: boolean;
  repoUrl: string;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ onDeploy, isDeploying, repoUrl }) => {
  const [branch, setBranch] = useState('main');
  const [installCommand, setInstallCommand] = useState('npm install --legacy-peer-deps');
  const [buildCommand, setBuildCommand] = useState('npm run build');
  const [containerImage, setContainerImage] = useState('node:20-alpine');
  const [envVars, setEnvVars] = useState([
    { key: 'NODE_ENV', value: 'production' },
    { key: 'PORT', value: '8000' },
  ]);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Source & Build */}
        <Card>
          <h3 className="text-base text-ink font-semibold mb-1">Source & Build</h3>
          <p className="text-xs text-text-secondary font-mono mb-5">Git tracking and build instructions</p>

          <div className="space-y-4">
            <FormField label="Branch">
              <Select value={branch} onChange={(e) => setBranch(e.target.value)}>
                <option value="main">main</option>
                <option value="staging">staging</option>
                <option value="development">development</option>
              </Select>
            </FormField>

            <FormField label="Install Command">
              <Input value={installCommand} onChange={(e) => setInstallCommand(e.target.value)} />
            </FormField>

            <FormField label="Build Command">
              <Input value={buildCommand} onChange={(e) => setBuildCommand(e.target.value)} />
            </FormField>
          </div>
        </Card>

        {/* Runtime */}
        <Card>
          <h3 className="text-base text-ink font-semibold mb-1">Runtime</h3>
          <p className="text-xs text-text-secondary font-mono mb-5">Container image used for the build</p>

          <div className="space-y-4">
            <FormField label="Container Image">
              <Select value={containerImage} onChange={(e) => setContainerImage(e.target.value)}>
                <option value="node:20-alpine">Node.js 20 Alpine</option>
                <option value="node:22-alpine">Node.js 22 Alpine</option>
                <option value="python:3.11-slim">Python 3.11 Slim</option>
                <option value="dockerfile">Custom Dockerfile</option>
              </Select>
            </FormField>
          </div>
        </Card>
      </div>

      {/* Environment Variables */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base text-ink font-semibold">Environment Variables</h3>
            <p className="text-xs text-text-secondary font-mono">Passed to the build with your deployment</p>
          </div>
          <button
            type="button"
            onClick={() => setEnvVars([...envVars, { key: '', value: '' }])}
            className="px-3 py-1.5 bg-surface-elevated border border-line text-gold hover:border-gold rounded-pill text-xs font-sans transition-colors"
          >
            + Add
          </button>
        </div>

        <div className="space-y-2">
          {envVars.map((ev, idx) => (
            <div key={idx} className="flex gap-2 font-mono text-xs">
              <Input
                placeholder="KEY"
                value={ev.key}
                onChange={(e) => {
                  const copy = [...envVars];
                  copy[idx].key = e.target.value;
                  setEnvVars(copy);
                }}
                className="w-1/3"
              />
              <Input
                placeholder="VALUE"
                value={ev.value}
                onChange={(e) => {
                  const copy = [...envVars];
                  copy[idx].value = e.target.value;
                  setEnvVars(copy);
                }}
              />
              <button
                type="button"
                onClick={() => setEnvVars(envVars.filter((_, i) => i !== idx))}
                className="px-3 bg-canvas border border-line text-error hover:border-error rounded-control transition-colors"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Deploy Action Bar */}
      <div className="bg-surface-elevated border border-line rounded-surface p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-base text-ink font-semibold">Ready to Deploy</h4>
          <p className="text-xs font-mono text-text-secondary mt-0.5">
            Pipeline will stream logs upon launch.
          </p>
        </div>
        <button
          onClick={() => {
            const formattedEnv = envVars
              .filter((ev) => ev.key.trim() !== '')
              .map((ev) => `${ev.key.trim()}=${ev.value.trim()}`)
              .join('\n');
            onDeploy({
              branch,
              buildCommand,
              installCommand,
              runtime: containerImage,
              envContent: formattedEnv || undefined,
            });
          }}
          disabled={isDeploying || !repoUrl}
          className="w-full sm:w-auto px-8 py-3 bg-ink hover:bg-ink/90 text-canvas font-sans text-sm font-medium rounded-pill transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          Deploy
        </button>
      </div>
    </div>
  );
};
