import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';

const SITE_DESCRIPTION =
  'Check what you have, what you’re missing, and what to do next — then file with software or a professional when you’re ready. Free readiness tools from Brownefield Holdings.';

export const metadata: Metadata = {
  metadataBase: new URL('https://taxclarity.io'),
  title: {
    default: 'TaxClarity — Know Before You File',
    template: '%s | TaxClarity',
  },
  description: SITE_DESCRIPTION,
  // No site-wide `robots` here: pages are indexable by default, and a site-wide
  // "index, follow" was also printed on 404 pages next to their own "noindex".
  openGraph: {
    type: 'website',
    siteName: 'TaxClarity',
    title: 'TaxClarity — Know Before You File',
    description: SITE_DESCRIPTION,
    url: 'https://taxclarity.io',
  },
  twitter: {
    card: 'summary',
    title: 'TaxClarity — Know Before You File',
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {/* Skip to main content — keyboard accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div id="main-content">{children}</div>
        {/* Vercel Web Analytics: cookieless page counts. Turn on in Vercel → Project → Analytics. */}
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
