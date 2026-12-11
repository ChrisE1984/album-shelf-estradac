import Image from "next/image";

interface AlbumCardProps{
    title: string,
    artist: string,
    genre: string,
    image?: string
}

const AlbumCard = ({title, artist, genre, image}:AlbumCardProps) =>{
    return(
        <li className="flex aspect-square flex-col justify-between rounded-sm border border-zinc-200 bg-white p-3">
        {image && (
            <Image
                src={image}
                alt={`${title} by ${artist} album cover`}
                width={500}
                height={500}
                className="min-h-0 w-full flex-1 object-contain"
            />
        )}
            <span className="font-medium text-zinc-900 text-2xl">{title}</span>
            <div className="flex flex-wrap gap-1">
                <span className="rounded-sm bg-zinc-100 px-1.5 py-0.5 text-lg text-zinc-600">{artist}</span>
                <span className="rounded-sm bg-zinc-100 px-1.5 py-0.5 text-lg text-zinc-600">{genre}</span>
            </div>
        </li>
    );
};

export default AlbumCard;