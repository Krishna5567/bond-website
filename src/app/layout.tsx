import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { ADSTERRA } from '@/lib/adsterra';
import { SITE } from '@/lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SITE.keywords],
  authors: [{ name: 'Krishna Tech', url: SITE.youtubeUrl }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: SITE.logoPath,
        width: SITE.logoWidth,
        height: SITE.logoHeight,
        alt: 'Bond AI Desktop Logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: SITE.title,
    description: SITE.description,
    images: [SITE.logoPath],
  },
  icons: {
    icon: SITE.logoPath,
    apple: SITE.logoPath,
  },
  verification: {
    google: 'VcrP5cQvuiAtZ5gHMRc3tD_mQG5yHrG2vxs0Ud6xLZg',
  },
  category: 'DeveloperApplication',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'Bond Desktop',
      alternateName: SITE.name,
      operatingSystem: 'Windows 10, Windows 11',
      applicationCategory: 'DeveloperApplication',
      softwareVersion: SITE.version,
      url: SITE.url,
      downloadUrl: SITE.installerDownloadUrl,
      installUrl: SITE.url,
      image: `${SITE.url}${SITE.logoPath}`,
      description: SITE.description,
      processorRequirements: 'x64 (64-bit) Intel / AMD x86_64',
      memoryRequirements: '4 GB RAM minimum (8 GB recommended)',
      storageRequirements: '450 MB',
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: SITE.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} ${jetbrainsMono.variable} bg-[#0a0f0d] text-white min-h-screen antialiased selection:bg-[#00A86B]/30 selection:text-emerald-300`}>
        {/* Structured Data for Search Engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
          }}
        />
        {/* Adsterra Popunder */}
        <Script
          id="adsterra-popunder"
          src={ADSTERRA.popunderSrc}
          data-cfasync="false"
          strategy="beforeInteractive"
        />
        {children}
        {/* Adsterra Social Bar */}
        <Script
          id="adsterra-social-bar"
          src={ADSTERRA.socialBarSrc}
          data-cfasync="false"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
