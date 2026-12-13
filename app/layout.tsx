import type { ReactNode } from 'react';
import type { Metadata } from "next";
import 'modern-normalize/modern-normalize.css';
import TanStackProvider from '../components/TanStackProvider/TanStackProvider';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import "./globals.css";
import { Roboto } from 'next/font/google'

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '700'],
});

interface RootLayoutProps {
  children: ReactNode;
  modal: ReactNode;
};

export const metadata: Metadata = {
  title: 'NoteHub',
  description: 'Simple and efficient application for managing personal notes',
  metadataBase: 'https://08-zustand-liard-seven.vercel.app/',
  openGraph: {
    title: 'NoteHub',
    description: 'application for managing personal notes',
    url: 'https://08-zustand-liard-seven.vercel.app/',
    images: [{
      url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
      alt: 'Notehub image',
      width: 1200,
      height: 630,
  }],
  }
};

export default function RootLayout({ children, modal }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={`${roboto.variable}`}>
        <TanStackProvider>
          <Header />
        <main>{children}</main>
        {modal}
          {<Footer />}
          </TanStackProvider>
      </body>
    </html>
  );
}

{/* export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <TanStackProvider>
          <Header />
          {children}
          <Footer />
        </TanStackProvider>
      </body>
    </html>
  );
} */}