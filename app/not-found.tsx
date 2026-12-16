import css from './NotFound.module.css';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: '404 - Page not found | NoteHub',
  description: 'Simple and efficient application for managing personal notes',
  metadataBase: new URL('https://08-zustand-liard-seven.vercel.app/'),
  openGraph: {
    title: '404 - Page not found | NoteHub',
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

export default function NotFound() {
  return (
    <>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </>
  );
}