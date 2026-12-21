import { flexHubFeatures } from '@/data/pricing';
import { surface } from '@/lib/studio';
import CheckList from './CheckList';
import PricingSection from './PricingSection';

const REASONS = [
  {
    title: 'Faster Development',
    text: 'Projects using FlexHub benefit from lower setup costs and faster delivery times.',
  },
  {
    title: 'Built-in Features',
    text: 'User management, content creation, and site management tools included out of the box.',
  },
  {
    title: 'Scalable Solution',
    text: 'Perfect for agencies managing multiple client sites with different access levels.',
  },
];

export default function FlexHubFeatures() {
  return (
    <PricingSection
      title="FlexHub CMS Platform"
      intro="Our proprietary CMS platform that powers many of our client websites. Built for agencies and organizations managing multiple sites with advanced user management and content creation capabilities."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {flexHubFeatures.map(group => (
          <div key={group.category} className={`${surface} p-5`}>
            <h3 className="mb-3 font-semibold text-slate-950 dark:text-white">
              {group.category}
            </h3>
            <CheckList items={group.features} />
          </div>
        ))}
      </div>
      <h3 className="mt-10 text-xl font-semibold text-slate-950 dark:text-white">
        Why Choose FlexHub?
      </h3>
      <div className="mt-4 grid gap-6 md:grid-cols-3">
        {REASONS.map(reason => (
          <div key={reason.title}>
            <h4 className="font-semibold text-slate-950 dark:text-white">
              {reason.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {reason.text}
            </p>
          </div>
        ))}
      </div>
    </PricingSection>
  );
}
