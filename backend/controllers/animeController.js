const Anime = require("../models/Anime");

exports.getAllAnimes = async (req, res) => {
    try {
        const animes = await Anime.find();
        res.json(animes);
    } catch (err) {
        res.status(500).json({ message: "Ошибка получения аниме" });
    }
};

exports.getAnimeById = async (req, res) => {
    try {
        const anime = await Anime.findById(req.params.id);
        if (!anime)
            return res.status(404).json({ message: "Аниме не найдено" });
        res.json(anime);
    } catch (err) {
        res.status(500).json({ message: "Ошибка сервера" });
    }
};
