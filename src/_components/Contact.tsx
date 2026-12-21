import { SITE } from '@/data/site-copy';
import { headline, lede, primaryButton } from '@/lib/studio';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

type ContactProps = {
  compact?: boolean;
  /** Case study pages: line up with their wider column. */
  wide?: boolean;
  /** Home page only: a full colour panel. */
  loud?: boolean;
};

export default function Contact({
  compact = false,
  wide = false,
  loud = false,
}: ContactProps) {
  if (loud) return <LoudContact />;

  return (
    <section className={compact ? 'pb-10 pt-8' : 'pb-16 pt-8'}>
      <div className={`mx-auto px-6 ${wide ? 'max-w-4xl' : 'max-w-3xl'}`}>
        <h2 className={`${headline} text-3xl md:text-4xl`}>
          {SITE.contactHeading}
        </h2>
        <p className={`${lede} mt-4`}>{SITE.contactLede}</p>
        <p className={`${lede} mt-3`}>
          Email{' '}
          <a
            href={`mailto:${SITE.email}`}
            className="py-3 font-semibold text-teal-800 underline underline-offset-4 dark:text-teal-300 sm:py-1"
          >
            {SITE.email}
          </a>
          .
        </p>
        <Link
          href={SITE.primaryHref}
          className={`${primaryButton} ${compact ? 'mt-5' : 'mt-6'}`}
        >
          {SITE.primaryCta}
        </Link>
      </div>
    </section>
  );
}

function LoudContact() {
  return (
    <section className="px-6 pb-20 pt-4">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-teal-800 via-teal-900 to-orange-800 px-8 py-14 text-white shadow-2xl shadow-orange-900/20 dark:from-purple-900 dark:via-slate-900 dark:to-pink-900 md:px-14 md:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="home-blob absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-400/40 blur-3xl dark:bg-pink-500/40" />
          <div
            className="home-blob absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-teal-300/30 blur-3xl dark:bg-purple-500/40"
            style={{ animationDelay: '-6s' }}
          />
        </div>
        <div className="relative max-w-2xl">
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            {SITE.contactHeading}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/90">
            {SITE.contactLede}
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href={SITE.primaryHref}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-slate-950 shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {SITE.primaryCta}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
            <p className="text-white/90">
              Email{' '}
              <a
                href={`mailto:${SITE.email}`}
                className="py-3 font-semibold text-white underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:py-1"
              >
                {SITE.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
