"use client";

import { useState } from "react";
import GenreFilter from "./GenreFilter";
import type { Albums } from "../types/albums";
import AlbumCard from "./AlbumCard";

interface AlbumListProps {
  albums: Albums[];
}

const AlbumList = ({ albums }: AlbumListProps) => {
  const [selectedGenre, setSelectedGenre] = useState("All");

  const filteredAlbums =
    selectedGenre === "All"
      ? albums
      : albums.filter((album) => album.genre === selectedGenre);

  return (
    <section>
      <GenreFilter
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
      />

      <p>
        Showing {filteredAlbums.length} of {albums.length} albums
      </p>

      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {filteredAlbums.map((album) => (
    <AlbumCard
    key={album.artist}
    title={album.title}
    artist={album.artist}
    genre={album.genre}
    image = {album.image}
  />
        ))}
      </ul>
    </section>
  );
};

export default AlbumList;