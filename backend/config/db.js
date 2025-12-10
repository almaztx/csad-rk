const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        // Подключение к MongoDB
        await mongoose.connect(
            "mongodb://almaz:passwd@127.0.0.1:27017/anime-project?authSource=admin"
        );
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1); // Остановить сервер при ошибке
    }
};

module.exports = connectDB;
