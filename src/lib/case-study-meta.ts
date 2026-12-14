import type { Metadata } from 'next';
import { readPublicImageSize } from '@/lib/image-size';
import { pageMeta, portfolioImageAlt } from '@/lib/seo';

type CaseStudyMetaInput = {
  title: string;
  summary?: string | null;
  description?: string | null;
  image?: string | null;
  path: string;
};

/** Social cards for one case study. The image is that project's cover. */
export function caseStudyMeta(work: CaseStudyMetaInput): Metadata {
  const image = work.image || undefined;
  const size = image ? readPublicImageSize(image) : null;

  return pageMeta({
    title: work.title,
    description: work.summary?.trim() || 'Built by AmpNet.',
    path: work.path,
    image,
    imageAlt: portfolioImageAlt(work),
    imageWidth: size?.width,
    imageHeight: size?.height,
  });
}
