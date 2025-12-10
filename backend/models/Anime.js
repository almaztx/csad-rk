const mongoose = require("mongoose");

const animeSchema = new mongoose.Schema({
    title: String,
    cover: String,
    rating: Number,
    votes: Number,
    genres: [String],
    description: String,
    audio: [String],
    subtitles: [String],
    awards: [String],
    restrictedContent: String,
    seasons: Number,
    episodes: Number,
});

module.exports = mongoose.model("Anime", animeSchema);
