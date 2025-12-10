import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const AnimeDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);

    const [anime, setAnime] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");

    useEffect(() => {
        const loadData = async () => {
            const animeRes = await api.get(`/animes/${id}`);
            setAnime(animeRes.data);

            const commentRes = await api.get(`/comments/${id}`);
            setComments(commentRes.data);
        };
        loadData();
    }, [id]);

    const handleSave = async () => {
        try {
            await api.post("/saved", { animeId: id });
            alert("Аниме добавлено в избранное!");
        } catch (err) {
            alert("Ошибка сохранения");
        }
    };

    const handleSendComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            const res = await api.post("/comments", {
                animeId: id,
                text: newComment,
            });
            setComments([...comments, res.data]);
            setNewComment("");
        } catch (err) {
            alert("Ошибка отправки комментария");
        }
    };

    if (!anime)
        return <div className="text-center mt-10 text-xl">Загрузка...</div>;

    return (
        <div className="max-w-5xl mx-auto px-4 pt-12 pb-20">
            {/* HERO */}
            <div
                className="w-full h-64 bg-cover bg-center rounded-xl flex items-end p-6 shadow-lg"
                style={{ backgroundImage: `url(${anime.cover})` }}
            >
                <h1 className="text-4xl font-bold text-white drop-shadow-lg">
                    {anime.title}
                </h1>
            </div>

            {/* INFO */}
            <div className="mt-8">
                <p className="text-gray-200 text-lg leading-relaxed mb-6">
                    {anime.description}
                </p>

                <h2 className="text-2xl font-semibold text-white mb-4">
                    Обзор
                </h2>

                {/* GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 text-gray-100">
                    <p>
                        <strong>Рейтинг:</strong> ⭐ {anime.rating} (
                        {anime.votes} голосов)
                    </p>
                    <p>
                        <strong>Жанры:</strong> {anime.genres.join(", ")}
                    </p>

                    <p>
                        <strong>Сезоны:</strong> {anime.seasons}
                    </p>
                    <p>
                        <strong>Эпизоды:</strong> {anime.episodes}
                    </p>

                    <p>
                        <strong>Аудио:</strong> {anime.audio.join(", ")}
                    </p>
                    <p>
                        <strong>Субтитры:</strong> {anime.subtitles.join(", ")}
                    </p>

                    <p className="col-span-full">
                        <strong>Награды:</strong>{" "}
                        {anime.awards.join(", ") || "Нет информации"}
                    </p>

                    <p className="col-span-full font-bold ">
                        <strong>Ограничение:</strong> {anime.restrictedContent}
                    </p>
                </div>

                {/* SAVE BUTTON */}
                <div className="mt-6">
                    {user ? (
                        <button
                            onClick={handleSave}
                            className="px-5 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg transition"
                        >
                            В избранное
                        </button>
                    ) : (
                        <p className="text-red-400 font-semibold">
                            Войдите, чтобы добавить в избранное
                        </p>
                    )}
                </div>
            </div>

            {/* COMMENTS */}
            <div className="mt-10">
                <h3 className="text-xl font-bold text-white mb-4">
                    Комментарии
                </h3>

                <div className="space-y-3">
                    {comments.map((c) => (
                        <div
                            key={c._id}
                            className="bg-gray-800 p-3 rounded-lg shadow"
                        >
                            <strong className="text-yellow-400">
                                {c.userId.username}
                            </strong>
                            : <span className="text-gray-200">{c.text}</span>
                        </div>
                    ))}
                </div>

                {/* COMMENT FORM */}
                <div className="mt-6">
                    {user ? (
                        <form
                            onSubmit={handleSendComment}
                            className="flex flex-col gap-3"
                        >
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Напишите комментарий..."
                                className="w-full p-3 bg-gray-900 text-gray-100 rounded-lg outline-none border border-gray-700 focus:border-yellow-500"
                                rows="3"
                            />
                            <button
                                type="submit"
                                className="w-fit px-6 py-2 bg-blue-600 hover:bg-blue-700 font-semibold rounded-lg transition"
                            >
                                Отправить
                            </button>
                        </form>
                    ) : (
                        <p className="text-gray-400">
                            Войдите, чтобы комментировать.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AnimeDetails;
