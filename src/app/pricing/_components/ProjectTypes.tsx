import { formatPriceRange, projectTypes } from '@/data/pricing';
import { surface } from '@/lib/studio';
import CheckList from './CheckList';
import PricingSection from './PricingSection';

export default function ProjectTypes() {
  return (
    <PricingSection title="Project Types & Complexity">
      <div className="grid gap-4 sm:grid-cols-2">
        {projectTypes.map(project => (
          <div key={project.name} className={`${surface} p-5 md:p-6`}>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
              {project.name}
            </h3>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
              {formatPriceRange(project.costRange.min, project.costRange.max)}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Starting price
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.description}
            </p>
            <h4 className="mb-3 mt-5 text-sm font-semibold text-slate-950 dark:text-white">
              Key Features
            </h4>
            <CheckList items={project.features} />
          </div>
        ))}
      </div>
      <p className="mt-6 text-slate-600 dark:text-slate-300">
        <strong className="font-semibold text-slate-950 dark:text-white">
          Projects that use existing internal platforms
        </strong>{' '}
        (like FlexHub) benefit from lower setup costs and faster delivery.
      </p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        All prices are starting points and subject to adjustment based on
        timeline, revisions, and complexity.
      </p>
    </PricingSection>
  );
}
