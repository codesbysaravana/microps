import React from 'react';
import { AuthSplitLayout } from '../components/auth/AuthSplitLayout';
import { SignupForm } from '../components/auth/SignupForm';

export const Signup: React.FC = () => {
  return (
    <AuthSplitLayout
      title="Connect a repo, ship to AWS,"
      subtitle="and watch every step."
      blurb="Create an account to deploy into your own AWS account with live build logs."
    >
      <SignupForm />
    </AuthSplitLayout>
  );
};
