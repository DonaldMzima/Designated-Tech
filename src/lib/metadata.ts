import type { Metadata } from 'next';
import { company } from '@/data/company';

// Never invent a production domain. Configure this before public deployment.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin
  : undefined;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    ...(siteUrl ? { alternates: { canonical: `${siteUrl}${path}` } } : {}),
    openGraph: {
      title: `${title} | ${company.name}`, description, type: 'website', locale: 'en_ZA',
      ...(siteUrl ? { url: `${siteUrl}${path}`, images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630 }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
