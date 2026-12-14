import { SITE } from '@/data/site-copy';
import { SITE_ORIGIN, plainText } from '@/lib/seo';

const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;

/**
 * Studio profile already linked on the site (open-source section).
 * LinkedIn and X are not linked, so they are not listed here.
 */
const SAME_AS = ['https://github.com/ampnetmedia'] as const;

/** Organization and local-business entry for the whole site. No street address or phone. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': ORGANIZATION_ID,
        name: 'AmpNet Media',
        url: SITE_ORIGIN,
        email: SITE.email,
        logo: `${SITE_ORIGIN}/android-chrome-512x512.png`,
        image: `${SITE_ORIGIN}/android-chrome-512x512.png`,
        areaServed: {
          '@type': 'Place',
          name: 'Dallas-Fort Worth, Texas',
        },
        sameAs: [...SAME_AS],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        name: 'AmpNet Media',
        url: SITE_ORIGIN,
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}

type CreativeWorkInput = {
  title: string;
  description?: string | null;
  image?: string | null;
  path: string;
};

/** One case study, using the title, description, and image already stored for it. */
export function creativeWorkJsonLd(work: CreativeWorkInput) {
  const description = plainText(work.description || '');
  const image = work.image ? new URL(work.image, SITE_ORIGIN).href : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: work.title,
    ...(description ? { description } : {}),
    ...(image ? { image } : {}),
    url: new URL(work.path, SITE_ORIGIN).href,
    creator: { '@id': ORGANIZATION_ID },
  };
}
