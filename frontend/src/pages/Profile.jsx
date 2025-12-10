import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import AnimeCard from "../components/AnimeCard";

export default function Profile() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [savedAnimes, setSavedAnimes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate("/login", { replace: true });
            return;
        }

        api.get("/saved")
            .then((res) => setSavedAnimes(res.data || []))
            .catch((err) => {
                console.error("Не удалось загрузить избранное:", err);
                setSavedAnimes([]);
            })
            .finally(() => setLoading(false));
    }, [user, navigate]);

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-900 pt-24 pb-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-4xl font-black text-white md:text-5xl">
                            Привет,{" "}
                            <span className="text-orange-500">
                                {user.username}
                            </span>
                            !
                        </h1>
                        <p className="mt-3 text-lg text-gray-400">
                            Здесь живёт твоя коллекция избранного
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="self-start rounded-xl bg-red-600 px-8 py-4 font-semibold text-white transition-all hover:bg-red-500 hover:shadow-xl active:scale-95"
                    >
                        Выйти
                    </button>
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-2/3 rounded-xl bg-gray-800" />
                                <div className="mt-4 h-6 rounded bg-gray-700" />
                                <div className="mt-2 h-4 w-4/5 rounded bg-gray-700" />
                            </div>
                        ))}
                    </div>
                ) : savedAnimes.length === 0 ? (
                    <div className="py-32 text-center">
                        <div className="mx-auto mb-8 h-40 w-40 rounded-full bg-gray-800/50" />
                        <p className="mb-8 text-2xl text-gray-400">
                            Пока здесь пусто
                        </p>
                        <Link
                            to="/"
                            className="inline-block rounded-xl bg-orange-600 px-10 py-4 font-semibold text-white transition hover:bg-orange-500"
                        >
                            Добавить первое аниме
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {savedAnimes.map((anime) => (
                            <AnimeCard
                                key={anime._id}
                                anime={anime}
                                isSaved={true}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
