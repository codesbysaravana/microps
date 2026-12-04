import React, { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { Card, FormField, Input, Toast } from '../ui/primitives';
import { authService } from '../../services/authService';

export const SettingsSection: React.FC = () => {
  const { user, token, updateUser } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ msg: string; type: 'info' | 'success' | 'error' } | null>(null);

  const activeToken = token || '';

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await authService.updateProfile(name);
      updateUser({ name });
      setToastMessage({ msg: 'Account profile updated successfully.', type: 'success' });
    } catch (err: any) {
      setToastMessage({ msg: err.message || 'Failed to update profile.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(activeToken);
    setToastMessage({ msg: 'Authentication Token copied to clipboard.', type: 'info' });
  };

  return (
    <div className="max-w-4xl space-y-8 animate-fadeIn">
      {toastMessage && (
        <Toast message={toastMessage.msg} type={toastMessage.type} onDismiss={() => setToastMessage(null)} />
      )}

      <div className="pb-4 border-b border-line">
        <h1 className="text-2xl font-semibold text-ink tracking-tight">
          Settings
        </h1>
        <p className="text-xs text-text-secondary font-mono mt-0.5">
          Your profile and session token.
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Card */}
        <Card>
          <h3 className="text-base text-ink font-semibold mb-1">Profile</h3>
          <p className="text-xs text-text-secondary font-mono mb-6">Your name and email</p>

          <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
            <FormField label="Full Name">
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </FormField>

            <FormField label="Email Address">
              <Input type="email" value={email} disabled />
            </FormField>

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 bg-ink hover:bg-ink/90 disabled:opacity-50 text-canvas text-sm font-medium rounded-pill transition-all"
              >
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          </form>
        </Card>

        {/* API Tokens Card */}
        <Card>
          <h3 className="text-base text-ink font-semibold mb-1">Session token</h3>
          <p className="text-xs text-text-secondary font-mono mb-6">Your current sign-in token. Treat it like a password.</p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
            <input
              type="password"
              value={activeToken}
              readOnly
              className="flex-1 bg-canvas border border-line rounded-control px-4 py-2.5 text-ink font-mono text-sm select-all"
            />
            <button
              onClick={handleCopyKey}
              disabled={!activeToken}
              className="px-5 py-2.5 bg-surface-elevated border border-line hover:border-gold text-ink text-sm rounded-pill transition-colors shrink-0"
            >
              Copy Token
            </button>
          </div>
        </Card>

      </div>
    </div>
  );
};
