import Contact from '@/_components/Contact';
import PlaceholderImage from '@/_components/PlaceholderImage';
import JsonLd from '@/components/JsonLd';
import {
  formatPortfolioDate,
  getPortfolioWorks,
  getPublicWebsite,
  getWorkBySlug,
  getWorkHref,
  getWorkSlug,
} from '@/data/portfolio';
import { caseStudyMeta } from '@/lib/case-study-meta';
import { portfolioImageAlt, portfolioLogoAlt } from '@/lib/seo';
import { creativeWorkJsonLd } from '@/lib/structured-data';
import { headline, lede, secondaryButton, surface } from '@/lib/studio';
import { ArrowLeft, ArrowUpRight, House } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return getPortfolioWorks()
    .filter(work => work.type === 'website')
    .map(work => ({ id: getWorkSlug(work.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id: slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return { title: 'Work' };
  const website = getPublicWebsite(work.id);
  return caseStudyMeta({
    title: work.title,
    summary: work.summary,
    description: work.description,
    image: website?.coverImage || work.image,
    path: getWorkHref(work),
  });
}

export default async function WebsiteCaseStudy({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: slug } = await params;
  const work = getWorkBySlug(slug);
  const website = work ? getPublicWebsite(work.id) : null;

  if (!website || !work) {
    notFound();
  }

  const created = formatPortfolioDate(website.createdAt);
  const updated = formatPortfolioDate(website.updatedAt);
  const body = work.summary || work.description;
  const visitHref = website.domain ? `https://${website.domain}` : work.url;
  const cover = website.coverImage || work.image;
  const path = getWorkHref(work);

  return (
    <article className="pb-2 pt-28">
      <JsonLd
        data={creativeWorkJsonLd({
          title: work.title,
          description: work.description,
          image: cover,
          path,
        })}
      />
      <div className="mx-auto max-w-4xl px-6">
        <Link
          href="/works/"
          className="-mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:mt-0 sm:min-h-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to work
        </Link>

        {website.coverImage ? (
          <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900 sm:mt-6">
            <Image
              src={website.coverImage}
              alt={portfolioImageAlt(work)}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        ) : null}

        <div className={`${surface} mt-6 p-6 md:p-8`}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
              {website.logo || work.image ? (
                <Image
                  src={website.logo || work.image}
                  alt={
                    website.logo
                      ? portfolioLogoAlt(work.title)
                      : portfolioImageAlt(work)
                  }
                  width={64}
                  height={64}
                  className="h-full w-full object-contain p-1.5"
                  unoptimized
                />
              ) : (
                <PlaceholderImage
                  width={64}
                  height={64}
                  category="website"
                  icon={work.id === 'realview' ? House : undefined}
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Website
              </p>
              <h1 className={`${headline} mt-1 text-4xl md:text-5xl`}>
                {work.title}
              </h1>
              {body ? <p className={`${lede} mt-3`}>{body}</p> : null}
              {(created || updated) && (
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                  {created ? `Created ${created}` : null}
                  {created && updated ? ' · ' : null}
                  {updated ? `Updated ${updated}` : null}
                </p>
              )}
              {visitHref ? (
                <a
                  href={visitHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${secondaryButton} mt-6`}
                >
                  {website.domain || 'Visit site'}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>

          {!work.creditOnly && website.features.length > 0 ? (
            <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                Included
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {website.features
                  .filter(feature => feature.displayName !== 'Works With')
                  .map(feature => (
                    <li
                      key={feature.id}
                      className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      {feature.displayName}
                    </li>
                  ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
      <Contact compact wide />
    </article>
  );
}
