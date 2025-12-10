const express = require("express");
const router = express.Router();
const animeController = require("../controllers/animeController");

router.get("/", animeController.getAllAnimes);
router.get("/:id", animeController.getAnimeById);

module.exports = router;
