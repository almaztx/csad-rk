import { Link } from "react-router-dom";

export default function AnimeCard({ anime }) {
    return (
        <Link
            to={`/anime/${anime._id}`}
            className="group block transform-gpu transition-all duration-300 hover:scale-105 hover:-translate-y-2"
        >
            <div className="relative overflow-hidden rounded-xl bg-gray-800 shadow-2xl">
                <img
                    src={anime.cover}
                    alt={`Обложка ${anime.title}`}
                    className="aspect-2/3 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 right-3 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-sm font-semibold text-orange-400">
                        ⭐ {anime.rating} ({anime.votes} голосов)
                    </p>
                </div>
            </div>

            <h3 className="mt-4 text-lg font-bold text-white line-clamp-2 group-hover:text-orange-400 transition-colors">
                {anime.title}
            </h3>

            <div className="mt-3 flex flex-wrap gap-2">
                {anime.genres.slice(0, 3).map((g) => (
                    <span
                        key={g}
                        className="rounded-full bg-gray-800 px-3 py-1 text-xs font-medium text-gray-300"
                    >
                        {g}
                    </span>
                ))}
                {anime.genres.length > 3 && (
                    <span className="text-xs text-gray-500 self-center">
                        +{anime.genres.length - 3}
                    </span>
                )}
            </div>
        </Link>
    );
}
