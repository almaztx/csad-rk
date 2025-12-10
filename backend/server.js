const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const animeRoutes = require("./routes/animeRoutes");
const commentRoutes = require("./routes/commentRoutes");
const savedRoutes = require("./routes/savedRoutes");

const app = express();
const PORT = 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/animes", animeRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/saved", savedRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
