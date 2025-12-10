const SavedAnime = require("../models/SavedAnime");

exports.saveAnime = async (req, res) => {
    try {
        const { animeId } = req.body;
        const userId = req.user.userId;

        let savedRecord = await SavedAnime.findOne({ userId });
        if (!savedRecord) {
            savedRecord = new SavedAnime({ userId, animeIds: [] });
        }

        if (!savedRecord.animeIds.includes(animeId)) {
            savedRecord.animeIds.push(animeId);
            await savedRecord.save();
        }

        res.json({ message: "Сохранено" });
    } catch (err) {
        res.status(500).json({ message: "Ошибка сохранения" });
    }
};

exports.getSavedAnimes = async (req, res) => {
    try {
        const savedRecord = await SavedAnime.findOne({
            userId: req.user.userId,
        }).populate("animeIds");
        res.json(savedRecord ? savedRecord.animeIds : []);
    } catch (err) {
        res.status(500).json({ message: "Ошибка получения списка" });
    }
};
