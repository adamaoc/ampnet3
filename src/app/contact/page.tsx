import { emailTopics, projectMailto } from '@/data/project-start';
import { SITE } from '@/data/site-copy';
import { headline, lede, primaryButton, surface } from '@/lib/studio';
import { Mail } from 'lucide-react';
import Link from 'next/link';
import CopyEmailButton from './_components/CopyEmailButton';

export default function ContactPage() {
  return (
    <div className="px-6 pb-20 pt-28">
      <div className="mx-auto max-w-2xl">
        <h1 className={`${headline} text-4xl md:text-5xl`}>
          {SITE.contactHeading}
        </h1>
        <p className={`${lede} mt-4`}>{SITE.contactLede}</p>
        <div className={`${surface} mt-10 p-6 md:p-8`}>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Email
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className={`${headline} mt-2 block text-lg underline decoration-teal-800/30 underline-offset-4 dark:decoration-teal-300/30 md:text-3xl`}
          >
            {SITE.email}
          </a>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={projectMailto(SITE.email)}
              className={`${primaryButton} min-h-11`}
            >
              <Mail className="h-4 w-4" aria-hidden />
              Write the email
            </a>
            <CopyEmailButton email={SITE.email} />
          </div>
        </div>
        <h2 className={`${headline} mt-12 text-2xl`}>What to include</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-600 marker:text-teal-700 dark:text-slate-300 dark:marker:text-teal-300">
          {emailTopics.map(topic => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
        <h2 className={`${headline} mt-10 text-2xl`}>What happens next</h2>
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
          Every project starts with a discovery call and a written proposal. See{' '}
          <Link
            href="/pricing/"
            className="py-3 font-semibold text-teal-800 underline underline-offset-4 dark:text-teal-300 sm:py-1"
          >
            starting prices
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
