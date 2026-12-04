import React from 'react';
import { Link } from 'react-router-dom';
import { AuthSplitLayout } from '../components/auth/AuthSplitLayout';
import { LoginFormCard } from '../components/auth/LoginFormCard';

export const Login: React.FC = () => {
  return (
    <AuthSplitLayout
      title="Ship to your own AWS,"
      subtitle="without the pipeline config."
      blurb="Connect a repo, watch it build, and see it go live."
    >
      <LoginFormCard />
      <p className="mt-8 font-body-md text-sm text-neutral-400">
        New to MicrOps?{' '}
        <Link to="/signup" className="text-gold hover:underline">
          Create an account
        </Link>
      </p>
    </AuthSplitLayout>
  );
};
