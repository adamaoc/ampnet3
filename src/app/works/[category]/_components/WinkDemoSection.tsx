'use client';

import { headline, surface } from '@/lib/studio';
import dynamic from 'next/dynamic';

// Loaded on its own, so other work pages do not download the editor.
const WinkDemo = dynamic(() => import('./WinkDemo'), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[359px] lg:min-h-[385px] items-center justify-center rounded-lg border border-slate-200 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
      Loading the editor…
    </div>
  ),
});

const WinkDemoSection = () => {
  return (
    <section id="demo" className="mx-auto max-w-4xl scroll-mt-20 px-6 pt-6">
      <div className={`${surface} p-4 sm:p-6 md:p-8`}>
        <h2 className={`${headline} text-2xl`}>Live demo</h2>
        <p className="mb-5 mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
          Nothing you type or add here is saved or sent anywhere. The last
          button in the toolbar shows the HTML that Wink would save.
        </p>
        <WinkDemo />
      </div>
    </section>
  );
};

export default WinkDemoSection;
