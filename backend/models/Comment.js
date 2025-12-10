const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    animeId: { type: mongoose.Schema.Types.ObjectId, ref: "Anime" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    text: String,
    date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Comment", commentSchema);
