import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/layout/Header';
import { Footer } from '@/components/Sections';
import { company } from '@/data/company';
import { siteUrl } from '@/lib/metadata';
import './globals.css';

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: 'Designated Tech | IT & Technology Solutions', template: '%s | Designated Tech' },
  description: company.description,
  openGraph: { title: company.name, description: company.description, type: 'website', locale: 'en_ZA', siteName: company.name },
  twitter: { card: 'summary_large_image' },
};
export default function RootLayout({ children }: { children: ReactNode }) {
  const structured = {
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    name: company.name, telephone: company.tel, description: company.description,
    sameAs: [company.google], ...(siteUrl ? { url: siteUrl } : {}),
  };
  return <html lang="en-ZA"><body><a className="skip" href="#main">Skip to content</a><Header /><main id="main" tabIndex={-1}>{children}</main><Footer /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} /></body></html>;
}
