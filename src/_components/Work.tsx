import WorkCard from '@/_components/WorkCard';
import { isPortfolioLead } from '@/data/portfolio';
import { getFeaturedWorksForHomepage } from '@/data/works';
import { SITE } from '@/data/site-copy';
import { headline, lede, secondaryButton } from '@/lib/studio';
import Link from 'next/link';

export default function Work() {
  const featuredWorks = getFeaturedWorksForHomepage();

  return (
    <section id="work" className="scroll-mt-24 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className={`${headline} text-4xl md:text-5xl`}>
              Work
              <span className="text-orange-500 dark:text-pink-400" aria-hidden>
                .
              </span>
            </h2>
            <p className={`${lede} mt-3 max-w-xl`}>{SITE.worksIntro}</p>
          </div>
          <Link href={SITE.secondaryHref} className={secondaryButton}>
            {SITE.secondaryCta}
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {featuredWorks.map((work, index) => {
            const lead = isPortfolioLead(work.id);
            return (
              <WorkCard
                key={work.id}
                work={work}
                emphasis={lead ? 'lead' : 'standard'}
                playful
                // Newest work spans the full row.
                className={index === 0 ? 'md:col-span-2' : undefined}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
