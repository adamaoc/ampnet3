import { addOnServices } from '@/data/pricing';
import { surface } from '@/lib/studio';
import PricingSection from './PricingSection';

export default function AddOns() {
  return (
    <PricingSection title="Optional Add-Ons">
      <ul
        className={`${surface} divide-y divide-slate-200 px-5 dark:divide-slate-800 md:px-6`}
      >
        {addOnServices.map(service => (
          <li
            key={service.name}
            className="flex items-baseline justify-between gap-6 py-4"
          >
            <div>
              <h3 className="font-semibold text-slate-950 dark:text-white">
                {service.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {service.description}
              </p>
            </div>
            <p className="shrink-0 font-semibold text-teal-800 dark:text-teal-300">
              {service.price}
            </p>
          </li>
        ))}
      </ul>
      <h3 className="mt-6 font-semibold text-slate-950 dark:text-white">
        Custom Add-Ons Available
      </h3>
      <p className="mt-1 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">
        Need something specific? We can create custom solutions tailored to your
        unique requirements. Every project is different, and we&apos;re here to
        make sure you get exactly what you need.
      </p>
    </PricingSection>
  );
}
