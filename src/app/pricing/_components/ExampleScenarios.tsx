import { exampleScenarios } from '@/data/pricing';
import { surface } from '@/lib/studio';
import PricingSection from './PricingSection';

export default function ExampleScenarios() {
  return (
    <PricingSection title="Real-World Examples">
      <div className="grid gap-4 md:grid-cols-3">
        {exampleScenarios.map(scenario => (
          <div key={scenario.title} className={`${surface} p-5 md:p-6`}>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
              {scenario.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {scenario.type}
            </p>
            <dl className="mt-5 space-y-4 text-sm leading-relaxed">
              <Fact label="Investment" value={scenario.cost} />
              <Fact label="Infrastructure" value={scenario.infrastructure} />
              <Fact label="Technology Stack" value={scenario.stack} />
            </dl>
          </div>
        ))}
      </div>
    </PricingSection>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-semibold text-slate-950 dark:text-white">{label}</dt>
      <dd className="text-slate-600 dark:text-slate-300">{value}</dd>
    </div>
  );
}
