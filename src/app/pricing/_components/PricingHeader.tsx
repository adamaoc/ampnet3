import { headline, lede } from '@/lib/studio';

export default function PricingHeader() {
  return (
    <>
      <h1 className={`${headline} text-4xl md:text-5xl`}>Pricing</h1>
      <p className={`${lede} mt-4 max-w-2xl`}>
        Pricing for web development projects. Every estimate is tailored to the
        work.
      </p>
    </>
  );
}
