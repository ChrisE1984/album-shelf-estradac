import AlbumList from "@/components/AlbumsList";
import { albumList } from "@/lib/albums";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Album Shelf</h1>
      <AlbumList albums={albumList} />
    </main>
  );
}
