import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import '../index.css';
import { Providers } from './providers';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'AstroVed Temple — Sacred Temples & Authentic Vedic Rituals',
  description:
    'Explore 49 sacred temples across India and book authentic Abhishekam, Homa, and Pooja rituals with live AstroVed service packages and pricing.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body className="bg-[#FFF9F0] text-[#2B1B14] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
