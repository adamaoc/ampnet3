import { engagementModels } from '@/data/pricing';
import { surface } from '@/lib/studio';
import type { ReactNode } from 'react';
import CheckList from './CheckList';
import PricingSection from './PricingSection';

export default function EngagementModels() {
  return (
    <PricingSection title="Engagement Models">
      <div className="grid gap-4 md:grid-cols-2">
        {engagementModels.map(model => (
          <div key={model.name} className={`${surface} p-5 md:p-6`}>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
              {model.name}
            </h3>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
              {model.summary}
            </p>
            <Part title="Billing Model">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {model.billingModel}
              </p>
            </Part>
            <Part title="What's Included">
              <CheckList items={model.includes} />
            </Part>
            {model.benefits ? (
              <Part title="Benefits">
                <CheckList items={model.benefits} />
              </Part>
            ) : null}
            <Part title="Considerations">
              <CheckList items={model.considerations} caution />
            </Part>
          </div>
        ))}
      </div>
    </PricingSection>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-5">
      <h4 className="mb-2 text-sm font-semibold text-slate-950 dark:text-white">
        {title}
      </h4>
      {children}
    </div>
  );
}
