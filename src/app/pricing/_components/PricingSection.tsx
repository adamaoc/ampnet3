import { headline, lede } from '@/lib/studio';
import type { ReactNode } from 'react';

type PricingSectionProps = {
  title: string;
  intro?: string;
  children: ReactNode;
};

export default function PricingSection({
  title,
  intro,
  children,
}: PricingSectionProps) {
  return (
    <section className="mt-16">
      <h2 className={`${headline} text-2xl md:text-3xl`}>{title}</h2>
      {intro ? <p className={`${lede} mt-3 max-w-3xl`}>{intro}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}
