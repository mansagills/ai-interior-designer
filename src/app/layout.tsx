import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Roomvision | AI Interior Design',
  description: 'Transform your space with AI-powered interior design. Upload a photo of any room and get professional design suggestions and photorealistic visualizations.',
  keywords: ['interior design', 'AI', 'room design', 'home decor', 'visualization', 'renovation'],
  authors: [{ name: 'Roomvision' }],
  openGraph: {
    title: 'Roomvision | AI Interior Design',
    description: 'Transform your space with AI-powered interior design suggestions and visualizations.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roomvision | AI Interior Design',
    description: 'Transform your space with AI-powered interior design suggestions and visualizations.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#e16d4d',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
