import Contact from '@/_components/Contact';
import { serviceFacts } from '@/_components/Services';
import { projectSteps } from '@/data/project-start';
import { SITE } from '@/data/site-copy';
import { pageMeta } from '@/lib/seo';
import { headline, lede, surface } from '@/lib/studio';
import type { Metadata } from 'next';

export const metadata: Metadata = pageMeta({
  title: 'About',
  description: `${SITE.about} ${SITE.aboutClose}`,
  path: '/about/',
});

export default function AboutPage() {
  return (
    <div className="pt-28">
      <div className="mx-auto max-w-3xl px-6 pb-6">
        <h1 className={`${headline} text-4xl md:text-5xl`}>About</h1>
        <p className={`${lede} mt-4`}>{SITE.about}</p>
        <p className={`${lede} mt-4`}>{SITE.aboutClose}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {serviceFacts.map(service => (
            <div key={service.title} className={`${surface} p-5`}>
              <service.icon
                className="h-5 w-5 text-teal-800 dark:text-teal-300"
                strokeWidth={1.75}
                aria-hidden
              />
              <h2 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">
                {service.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        <h2 className={`${headline} mt-14 text-2xl md:text-3xl`}>Adam Moore</h2>
        <p className={`${lede} mt-4`}>{SITE.aboutAdam}</p>
        <h2 className={`${headline} mt-14 text-2xl md:text-3xl`}>
          How a project runs
        </h2>
        <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {projectSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span
                className="w-4 shrink-0 text-2xl font-semibold leading-7 text-teal-800 dark:text-teal-300"
                aria-hidden
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Contact compact />
    </div>
  );
}
