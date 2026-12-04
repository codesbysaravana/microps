import React from 'react';
import { Link } from 'react-router-dom';

export const LoginHeader: React.FC = () => {
  return (
    <div className="mb-8 sm:mb-10 text-center select-none shrink-0">
      <Link
        to="/"
        className="inline-block font-headline-lg text-4xl sm:text-5xl font-semibold text-ivory mb-3 tracking-tight hover:opacity-90 transition-opacity"
      >
        MicrOps
      </Link>
      <p className="font-mono text-xs text-neutral-500">
        Deploy to your own AWS account.
      </p>
    </div>
  );
};
