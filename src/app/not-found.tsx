import { SITE } from '@/data/site-copy';
import { headline, lede, primaryButton, secondaryButton } from '@/lib/studio';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="px-6 pb-20 pt-28">
      <div className="mx-auto max-w-2xl">
        <h1 className={`${headline} text-4xl md:text-5xl`}>Page not found</h1>
        <p className={`${lede} mt-4`}>
          This page has moved, or it was never here.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={`${primaryButton} min-h-11`}>
            Go to the home page
          </Link>
          <Link
            href={SITE.secondaryHref}
            className={`${secondaryButton} min-h-11`}
          >
            {SITE.secondaryCta}
          </Link>
        </div>
      </div>
    </div>
  );
}
