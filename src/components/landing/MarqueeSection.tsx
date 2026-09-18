import React from 'react';

export const MarqueeSection: React.FC = () => {
  const items = [
    'MONEY',
    'CASH FLOW',
    'INVESTMENTS',
    'GOALS',
    'TAX',
    'RISK',
    'DOCUMENTS',
    'DECISIONS',
    'OPPORTUNITIES',
    'FINANCIAL INTELLIGENCE',
  ];

  return (
    <div className="bg-black border-y border-white/10 py-5 overflow-hidden select-none">
      <div className="flex whitespace-nowrap animate-marquee">
        {Array.from({ length: 4 }).flatMap(() => items).map((text, idx) => (
          <div key={idx} className="flex items-center gap-6 mx-4">
            <span className="text-sm md:text-base font-mono tracking-widest text-white/80 uppercase font-semibold">
              {text}
            </span>
            <span className="text-white/40 text-xs">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};
