import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Ortopedia canina a medida en Tenerife`,
    template: `%s · ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.contact.person }],
  generator: 'Next.js',
  keywords: [
    'ortopedia canina',
    'silla de ruedas para perros',
    'prótesis canina',
    'arnés de soporte perro',
    'ortopedia animal Tenerife',
    'fabricante ortopedia perros Canarias',
    'displasia perro',
    'amputación perro silla',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description:
      'No vendemos aluminio, devolvemos la libertad y la dignidad a tu compañero. Ortopedia animal a medida en Santa Cruz de Tenerife.',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
  },
  alternates: { canonical: siteConfig.url },
  icons: {
    icon: [
      {
        url: 'data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ccircle cx=%2750%27 cy=%2750%27 r=%2748%27 fill=%27%23F37A24%27/%3E%3Cellipse cx=%2730%27 cy=%2730%27 rx=%2710%27 ry=%2713%27 fill=%27white%27/%3E%3Cellipse cx=%2750%27 cy=%2722%27 rx=%2710%27 ry=%2713%27 fill=%27white%27/%3E%3Cellipse cx=%2770%27 cy=%2730%27 rx=%2710%27 ry=%2713%27 fill=%27white%27/%3E%3Cellipse cx=%2782%27 cy=%2750%27 rx=%279%27 ry=%2712%27 fill=%27white%27/%3E%3Cpath d=%27M30 55 Q50 40 70 55 Q80 75 50 82 Q20 75 30 55Z%27 fill=%27white%27/%3E%3C/svg%3E',
        type: 'image/svg+xml',
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#FEFCF8',
  width: 'device-width',
  initialScale: 1,
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'Organization'],
  '@id': `${siteConfig.url}#organization`,
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.contact.phone,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Tenerife' },
    { '@type': 'AdministrativeArea', name: 'Canarias' },
  ],
  openingHours: 'Mo-Fr 09:00-14:00, Mo-Fr 16:00-19:00',
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
