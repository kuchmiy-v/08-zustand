import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import NotesClient from './Notes.client';
import { Metadata } from 'next';

interface FilterNotesPageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({
  params,
}: FilterNotesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug?.[0] ?? 'all'; 
  return {
    title: `NoteHub filter: ${tag}`,
    description: `Notes filter ${tag} category`,
  openGraph: {
    url: `/notes/filter/${tag}`,
    images: [{
      url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
      alt: 'Notehub image',
      width: 1200,
      height: 630,
  }],
  }
  }
  
}

export default async function FilterNotesPage({
  params,
}: FilterNotesPageProps) {
  const { slug } = await params;
  const tag = slug?.[0] ?? 'all';

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['notes', '', 1, tag],
    queryFn: () => fetchNotes({ page: 1, perPage: 12, search: '', tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}