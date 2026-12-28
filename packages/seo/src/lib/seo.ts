
import type { Metadata } from 'next';

export interface SeoMetadataOptions {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  noIndex?: boolean;
}

export function createMetadata({
  title,
  description,
  canonical,
  image,
  noIndex = false,
}: SeoMetadataOptions): Metadata {
  return {
    title,
    description,

    alternates: canonical
      ? {
          canonical,
        }
      : undefined,

    robots: {
      index: !noIndex,
      follow: !noIndex,
    },

    openGraph: {
      title,
      description,
      type: 'website',
      images: image ? [image] : undefined,
    },

    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
