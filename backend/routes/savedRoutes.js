const express = require("express");
const router = express.Router();
const savedController = require("../controllers/savedController");
const { authenticateToken } = require("../middleware/authMiddleware");

router.post("/", authenticateToken, savedController.saveAnime);
router.get("/", authenticateToken, savedController.getSavedAnimes);

module.exports = router;
