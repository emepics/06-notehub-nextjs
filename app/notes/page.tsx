import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
export const dynamic = "force-dynamic";
import NotesClient from "./Notes.client";
import { fetchNotes } from "@/lib/api";
export default async function Notes() {
  const client = new QueryClient();
  await client.prefetchQuery({
    queryKey: ["notes", 1, ""],
    queryFn: () => fetchNotes({ page: 1 }),
  });
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
