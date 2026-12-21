import { SITE } from '@/data/site-copy';
import { headline, lede, primaryButton } from '@/lib/studio';
import Link from 'next/link';

export default function GetStarted() {
  return (
    <section className="mt-16">
      <h2 className={`${headline} text-3xl md:text-4xl`}>
        Ready to Get Started?
      </h2>
      <p className={`${lede} mt-4 max-w-2xl`}>
        Every project starts with a discovery call and written proposal
        outlining scope and deliverables.
      </p>
      <Link
        href={SITE.primaryHref}
        className={`${primaryButton} mt-6 min-h-11`}
      >
        {SITE.primaryCta}
      </Link>
    </section>
  );
}
