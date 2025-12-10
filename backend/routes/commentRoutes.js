const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");
const { authenticateToken } = require("../middleware/authMiddleware");

router.get("/:animeId", commentController.getComments);
// Защищенный роут: сначала проверяем токен, потом выполняем контроллер
router.post("/", authenticateToken, commentController.addComment);

module.exports = router;
