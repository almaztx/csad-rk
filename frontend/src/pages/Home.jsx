import { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import AnimeCard from "../components/AnimeCard";

export default function Home() {
    const [animes, setAnimes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get("search")?.trim() || "";
    const [inputValue, setInputValue] = useState(query);

    useEffect(() => setInputValue(query), [query]);

    useEffect(() => {
        api.get("/animes")
            .then((res) => setAnimes(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const handleInput = (e) => {
        const val = e.target.value;
        setInputValue(val);
        if (val.trim()) {
            setSearchParams({ search: val });
        } else {
            setSearchParams({});
        }
    };

    const clearSearch = () => {
        setInputValue("");
        setSearchParams({});
    };

    const filtered = useMemo(() => {
        if (!query) return animes;
        const q = query.toLowerCase();
        return animes.filter((a) => a.title.toLowerCase().includes(q));
    }, [animes, query]);

    return (
        <div className="min-h-screen bg-gray-900 pt-8 pb-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl md:text-5xl font-black text-white mb-12">
                    Каталог Аниме
                </h1>

                {/* Поиск */}
                <div className="relative max-w-2xl mx-auto mb-12">
                    <input
                        type="text"
                        placeholder="Найти аниме..."
                        value={inputValue}
                        onChange={handleInput}
                        className="w-full rounded-2xl bg-gray-800 py-5 pl-14 pr-12 text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-orange-500/50 transition-shadow"
                    />

                    {/* Лупа */}
                    <svg
                        className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500 pointer-events-none"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>

                    {query && (
                        <button
                            onClick={clearSearch}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    )}
                </div>

                {loading && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                        {[...Array(18)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-2/3 rounded-xl bg-gray-800" />
                                <div className="mt-4 h-5 rounded bg-gray-700" />
                                <div className="mt-2 h-4 w-3/4 rounded bg-gray-700" />
                            </div>
                        ))}
                    </div>
                )}

                {!loading && filtered.length === 0 && (
                    <div className="text-center py-32">
                        <p className="text-2xl text-gray-400">
                            {query
                                ? `Ничего не найдено по запросу «${query}»`
                                : "Каталог пуст"}
                        </p>
                    </div>
                )}

                {!loading && filtered.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                        {filtered.map((anime) => (
                            <AnimeCard key={anime._id} anime={anime} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
