import { SITE } from '@/data/site-copy';
import { headline, lede, surface } from '@/lib/studio';
import { Boxes, Globe } from 'lucide-react';

export const serviceFacts = [
  {
    icon: Globe,
    title: 'Websites',
    description:
      'Marketing sites, magazines, and product sites built for the people who use them.',
  },
  {
    icon: Boxes,
    title: 'Tools and products',
    description:
      'Interfaces and software that do a job, including open-source tools we maintain.',
  },
];

const ACCENTS = [
  'from-teal-500 to-emerald-400 shadow-teal-500/30 dark:from-teal-400 dark:to-cyan-400',
  'from-orange-500 to-amber-400 shadow-orange-500/30 dark:from-pink-500 dark:to-purple-500',
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className={`${headline} text-4xl md:text-5xl`}>What we build</h2>
        <p className={`${lede} mt-3`}>
          Websites first, then tools and products.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {serviceFacts.map((service, index) => (
            <div
              key={service.title}
              className={`${surface} group relative overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 dark:hover:shadow-black/40 md:p-8`}
            >
              <span
                className="pointer-events-none absolute right-4 top-2 select-none text-[7rem] font-black leading-none text-slate-100 transition-colors group-hover:text-slate-200 dark:text-slate-800/70 dark:group-hover:text-slate-800"
                aria-hidden
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div
                className={`home-wiggle relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg ${ACCENTS[index % ACCENTS.length]}`}
              >
                <service.icon
                  className="h-6 w-6 text-white"
                  strokeWidth={2}
                  aria-hidden
                />
              </div>
              <h3 className="relative mt-5 text-xl font-semibold text-slate-950 dark:text-white">
                {service.title}
              </h3>
              <p className="relative mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-300">
          {SITE.alsoAvailable}
        </p>
      </div>
    </section>
  );
}
