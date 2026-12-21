'use client';

import { Pause, Play, Sparkle } from 'lucide-react';
import { useState } from 'react';

export type TickerItem = { id: string; title: string; label: string };

export default function Ticker({ items }: { items: TickerItem[] }) {
  const [paused, setPaused] = useState(false);

  if (!items.length) return null;

  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center gap-8 pr-8"
      aria-hidden={hidden || undefined}
    >
      {items.map(item => (
        <li key={item.id} className="flex items-center gap-3 whitespace-nowrap">
          <Sparkle
            className="h-4 w-4 text-orange-500 dark:text-pink-400"
            aria-hidden
          />
          <span className="text-lg font-semibold text-slate-950 dark:text-white">
            {item.title}
          </span>
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="home-marquee-wrap relative -rotate-1 border-y border-slate-900/10 bg-white/70 py-4 backdrop-blur dark:border-white/10 dark:bg-slate-900/60">
      {/* Names fade out before they reach the button. */}
      <div className="motion-safe:[mask-image:linear-gradient(to_left,transparent_5rem,#000_8rem)]">
        <div
          className="home-marquee flex w-max"
          style={paused ? { animationPlayState: 'paused' } : undefined}
        >
          {row(false)}
          {row(true)}
        </div>
      </div>
      {/* Reduced motion already stops the ticker, so the button goes away. */}
      <div className="absolute inset-y-0 right-4 flex items-center motion-reduce:hidden min-[390px]:right-6">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={
            paused ? 'Play the project ticker' : 'Pause the project ticker'
          }
          className="inline-flex h-11 w-11 rotate-1 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-sm hover:border-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500 md:h-10 md:w-10"
        >
          {paused ? (
            <Play className="h-4 w-4 fill-current" aria-hidden />
          ) : (
            <Pause className="h-4 w-4 fill-current" aria-hidden />
          )}
        </button>
      </div>
    </div>
  );
}
