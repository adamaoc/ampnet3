import type { Metadata } from 'next';

export const SITE_ORIGIN = 'https://ampnet.media';

const OG_IMAGE = '/og.png';

type PageMetaInput = {
  description: string;
  path: string;
  title?: string;
  absoluteTitle?: string;
  /** Cover shown when this page is shared. Other pages keep the site image. */
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

/** Turn stored HTML into one line of plain text. */
export function plainText(value: string): string {
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

type AltSource = {
  title: string;
  summary?: string | null;
  description?: string | null;
};

/** Alt text for a project cover, from the title and summary already on the site. */
export function portfolioImageAlt(work: AltSource): string {
  const text = plainText(work.summary || work.description || '');
  if (!text) return work.title;
  if (text.toLowerCase().startsWith(work.title.toLowerCase())) return text;
  return `${work.title}. ${text}`;
}

export function portfolioLogoAlt(title: string): string {
  return `${title} logo`;
}

/** Social title, description, canonical, and cards for one public route. */
export function pageMeta({
  description,
  path,
  title,
  absoluteTitle,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
}: PageMetaInput): Metadata {
  const socialTitle =
    absoluteTitle ??
    (title
      ? `${title} — AMPNET`
      : 'AMPNET — We build digital experiences that perform');

  const socialImage = image
    ? {
        url: image,
        alt: imageAlt || socialTitle,
        ...(imageWidth ? { width: imageWidth } : {}),
        ...(imageHeight ? { height: imageHeight } : {}),
      }
    : {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'AMPNET — We build digital experiences that perform',
      };

  return {
    ...(absoluteTitle
      ? { title: { absolute: absoluteTitle } }
      : title
        ? { title }
        : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: 'AMPNET',
      type: 'website',
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [image ?? OG_IMAGE],
    },
  };
}
