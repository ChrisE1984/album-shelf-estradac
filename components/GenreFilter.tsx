interface GenreFilterProps {
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
}

export default function GenreFilter({selectedGenre, onGenreChange,}: GenreFilterProps) {
  const genres = ["Rock", "Metal", "Grunge"];

  return (
    <div>
      <button
        type="button"
        aria-pressed={selectedGenre === "All"}
        className={`mx-2 ml-0 rounded-sm border px-3 py-1 transition-colors ${
          selectedGenre === "All"
            ? "border-blue-700 bg-blue-700 text-white"
            : "border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100"
        }`}
        onClick={() => onGenreChange("All")}
      >
        All
      </button>

      {genres.map((genre) => (
        <button
          key={genre}
          type="button"
          aria-pressed={selectedGenre === genre}
          className={`mx-2 rounded-sm border px-3 py-1 transition-colors ${
            selectedGenre === genre
              ? "border-blue-700 bg-blue-700 text-white"
              : "border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100"
          }`}
          onClick={() => onGenreChange(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}