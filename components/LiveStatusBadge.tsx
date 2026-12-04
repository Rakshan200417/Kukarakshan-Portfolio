'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface LiveStatusBadgeProps {
  compact?: boolean;
}

export default function LiveStatusBadge({ compact = false }: LiveStatusBadgeProps) {
  const [colomboTime, setColomboTime] = useState<string>('');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Colombo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });

    const tick = () => {
      setColomboTime(formatter.format(new Date()));
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-mono-900/90 border border-mono-800 rounded-sm text-[10px] font-display tracking-wider text-mono-300">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <span className="text-white font-semibold">COLOMBO, LK</span>
        <span className="text-mono-700">|</span>
        <span className="tabular-nums text-mono-200">{colomboTime || '--:--:--'}</span>
        <span className="text-mono-400">GMT+5:30</span>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3 py-1.5 bg-mono-900/90 border border-mono-700/80 rounded-sm text-[10px] sm:text-[11px] font-display tracking-wider uppercase shadow-[0_0_18px_rgba(255,255,255,0.06)]">
      <span className="inline-flex items-center gap-1.5 text-white font-bold">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
        </span>
        <span>OPEN FOR INTERNSHIPS &amp; FREELANCE</span>
      </span>
      <span className="hidden sm:inline text-mono-700">•</span>
      <span className="inline-flex items-center gap-1.5 text-mono-300 font-semibold">
        <Clock className="w-3 h-3 text-mono-400" />
        <span>COLOMBO</span>
        <span className="text-white tabular-nums">{colomboTime || '--:--:--'}</span>
        <span className="text-mono-400 text-[9px]">GMT+5:30</span>
      </span>
    </div>
  );
}
