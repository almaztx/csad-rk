const mongoose = require("mongoose");

const savedAnimeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    animeIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Anime" }],
});

module.exports = mongoose.model("SavedAnime", savedAnimeSchema);
