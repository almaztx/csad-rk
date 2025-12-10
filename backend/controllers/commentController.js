const Comment = require("../models/Comment");

exports.getComments = async (req, res) => {
    try {
        const comments = await Comment.find({
            animeId: req.params.animeId,
        }).populate("userId", "username");
        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: "Ошибка загрузки комментариев" });
    }
};

exports.addComment = async (req, res) => {
    try {
        const { animeId, text } = req.body;
        const newComment = new Comment({
            animeId,
            userId: req.user.userId, // ID берем из токена
            text,
        });
        await newComment.save();

        const populatedComment = await newComment.populate(
            "userId",
            "username"
        );
        res.json(populatedComment);
    } catch (err) {
        res.status(500).json({ message: "Ошибка добавления комментария" });
    }
};
