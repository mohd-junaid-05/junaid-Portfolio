import type { Metadata } from 'next';
import {
  Anton,
  Archivo,
  Changa,
  Instrument_Serif,
  JetBrains_Mono,
  Shippori_Mincho,
} from 'next/font/google';
import { BootstrapScript } from '@/components/layout/BootstrapScript';
import { ChapterRail } from '@/components/layout/ChapterRail';
import { CursorFx } from '@/components/layout/CursorFx';
import { GrainOverlay } from '@/components/layout/GrainOverlay';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { Preloader } from '@/components/motion/Preloader';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-anton',
});

const archivo = Archivo({
  weight: 'variable',
  axes: ['wdth'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-archivo',
});

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument',
});

const jetbrainsMono = JetBrains_Mono({
  weight: 'variable',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

const shipporiMincho = Shippori_Mincho({
  weight: '800',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-shippori',
});

const changa = Changa({
  weight: '800',
  subsets: ['arabic'],
  display: 'swap',
  variable: '--font-urdu-changa',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://junaid-portfolio-brown.vercel.app';

const ogImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Mohd Junaid — Full-Stack Developer & AI Engineer portfolio preview',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Mohd Junaid — Full-Stack Developer & AI Engineer',
  description:
    'Portfolio of Mohd Junaid — B.Tech CSE student at SCET Hyderabad, President of NEXUS Coding Club, and builder of Repnex, Roomify, Ghost AI, and NigamSetu.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Mohd Junaid — Full-Stack Developer & AI Engineer',
    title: 'Mohd Junaid — Full-Stack Developer & AI Engineer',
    description:
      'Portfolio of Mohd Junaid — B.Tech CSE student at SCET Hyderabad, President of NEXUS Coding Club, and builder of Repnex, Roomify, Ghost AI, and NigamSetu.',
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohd Junaid — Full-Stack Developer & AI Engineer',
    description:
      'Portfolio of Mohd Junaid — B.Tech CSE student at SCET Hyderabad, President of NEXUS Coding Club, and builder of Repnex, Roomify, Ghost AI, and NigamSetu.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: ogImage.alt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const fontVariables = [
  anton.variable,
  archivo.variable,
  instrumentSerif.variable,
  jetbrainsMono.variable,
  shipporiMincho.variable,
  changa.variable,
].join(' ');

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-theme="blood"
      data-motion="on"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <BootstrapScript />
      </head>
      <body>
        <MotionProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SiteHeader />
          <GrainOverlay />
          <CursorFx />
          <ChapterRail />
          <main id="main" tabIndex={-1}>
            <Preloader />
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
