import { getCategoryLabel } from '@/data/portfolio';
import { SITE } from '@/data/site-copy';
import { portfolioImageAlt } from '@/lib/seo';
import { getCombinedWorks, getFeaturedWorksForHomepage } from '@/data/works';
import { headline, lede, primaryButton, secondaryButton } from '@/lib/studio';
import { ArrowRight, Sparkle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type React from 'react';

// Split the locked headline so the last word can carry the gradient.
const splitAt = SITE.heroTitle.lastIndexOf(' ');
const titleLead = SITE.heroTitle.slice(0, splitAt);
const titleLast = SITE.heroTitle.slice(splitAt + 1);

const STACK = [
  { tilt: '-7deg', place: 'left-0 top-10 z-10', delay: '0s' },
  { tilt: '5deg', place: 'right-0 top-0 z-20', delay: '-2.5s' },
  { tilt: '-2deg', place: 'left-10 bottom-0 z-30', delay: '-5s' },
];

export default function Hero() {
  const covers = getFeaturedWorksForHomepage()
    .filter(work => work.hasCover && work.image)
    .slice(0, STACK.length);
  const ticker = getCombinedWorks();

  return (
    <section className="relative overflow-hidden pb-6 pt-28 md:pt-32">
      <Backdrop />

      <div className="relative mx-auto grid max-w-[calc(64rem+3rem)] items-center gap-12 px-6 pb-16 md:pb-20 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1
            className={`${headline} text-5xl leading-[1.02] sm:text-6xl md:text-7xl`}
          >
            {titleLead}{' '}
            <span className="home-shine relative inline-block bg-gradient-to-r from-teal-600 via-orange-500 to-teal-600 bg-clip-text pr-1 text-transparent dark:from-teal-300 dark:via-orange-300 dark:to-pink-400">
              {titleLast}
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-orange-500 dark:text-pink-400"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M2 9 C 50 2, 100 2, 198 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className={`${lede} mt-7 max-w-xl`}>{SITE.heroSubhead}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href={SITE.primaryHref}
              className={`${primaryButton} group px-6 py-3 text-base shadow-lg shadow-orange-700/20 transition-transform hover:-translate-y-0.5`}
            >
              {SITE.primaryCta}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            <Link
              href={SITE.secondaryHref}
              className={`${secondaryButton} px-6 py-3 text-base transition-transform hover:-translate-y-0.5`}
            >
              {SITE.secondaryCta}
            </Link>
          </div>
        </div>

        {covers.length ? (
          <div
            className="relative mx-auto hidden aspect-[5/4] w-full max-w-lg lg:block"
            aria-hidden
          >
            {covers.map((work, index) => {
              const slot = STACK[index];
              return (
                <div
                  key={work.id}
                  className={`home-float absolute w-[72%] ${slot.place}`}
                  style={
                    {
                      '--tilt': slot.tilt,
                      animationDelay: slot.delay,
                    } as React.CSSProperties
                  }
                >
                  <div className="overflow-hidden rounded-2xl border border-white/60 bg-white shadow-2xl shadow-slate-900/20 ring-1 ring-slate-900/5 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/50">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={work.image}
                        alt={portfolioImageAlt(work)}
                        fill
                        className="object-cover object-top"
                        unoptimized
                        priority
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>

      <Ticker
        items={ticker.map(work => ({
          id: work.id,
          title: work.title,
          label: getCategoryLabel(work.category),
        }))}
      />
    </section>
  );
}

function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="home-dots absolute inset-0" />
      <div className="home-blob absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-teal-400/30 blur-3xl dark:bg-teal-500/20" />
      <div
        className="home-blob absolute -right-24 top-20 h-[26rem] w-[26rem] rounded-full bg-orange-400/30 blur-3xl dark:bg-pink-600/20"
        style={{ animationDelay: '-5s' }}
      />
      <div
        className="home-blob absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl dark:bg-purple-600/25"
        style={{ animationDelay: '-9s' }}
      />
    </div>
  );
}

type TickerItem = { id: string; title: string; label: string };

function Ticker({ items }: { items: TickerItem[] }) {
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
      <div className="home-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
