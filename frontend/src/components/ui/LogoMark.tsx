import React from 'react';

/** The MicrOps mark: black arrow on a gold tile. Matches public/favicon.svg. */
export const LogoMark: React.FC<{ size?: number; className?: string }> = ({ size = 20, className }) => (
  <svg aria-hidden width={size} height={size} viewBox="0 0 512 512" className={className}>
    <rect width="512" height="512" rx="112" fill="#d4af37" />
    <path d="M160 352L352 160M200 160h152v152" fill="none" stroke="#000" strokeWidth="48" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
