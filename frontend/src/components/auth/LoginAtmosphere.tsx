import React from 'react';

export const LoginAtmosphere: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-radial from-gold/[0.05] to-transparent rounded-full blur-3xl"></div>
    </div>
  );
};
