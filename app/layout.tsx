import type { ReactNode } from 'react';
import type { Metadata } from "next";
import 'modern-normalize/modern-normalize.css';
import TanStackProvider from '../components/TanStackProvider/TanStackProvider';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import "./globals.css";

interface RootLayoutProps {
  children: ReactNode;
  modal: ReactNode;
}

export const metadata: Metadata = {
  title: 'NoteHub',
  description: 'Simple and efficient application for managing personal notes',
};

export default function RootLayout({ children, modal }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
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