import { SITE } from '@/data/site-copy';
import { headline, lede } from '@/lib/studio';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl bg-gradient-to-br from-teal-500 via-amber-400 to-orange-500 p-[2px] dark:from-teal-400 dark:via-purple-500 dark:to-pink-500">
          <div className="grid gap-8 rounded-[calc(1.5rem-2px)] bg-white p-8 dark:bg-slate-950 md:grid-cols-[1fr_1.2fr] md:p-12">
            <div>
              <h2 className={`${headline} text-4xl md:text-5xl`}>About</h2>
              <p className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-slate-950 dark:text-white md:text-3xl">
                {SITE.aboutClose}
              </p>
            </div>
            <div className="md:pt-2">
              <p className={lede}>{SITE.about}</p>
              <Link
                href="/about/"
                className="group mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-800 underline-offset-4 hover:underline dark:text-teal-300 sm:mt-6 sm:min-h-6"
              >
                About AmpNet
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
