const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { SECRET_KEY } = require("../middleware/authMiddleware");

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email уже занят" });
        }

        const newUser = new User({ username, email, password });
        await newUser.save();
        res.json({ message: "Пользователь создан!" });
    } catch (err) {
        res.status(500).json({ message: "Ошибка регистрации" });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user || user.password !== password) {
            return res
                .status(400)
                .json({ message: "Неверный email или пароль" });
        }

        const token = jwt.sign(
            { userId: user._id, username: user.username },
            SECRET_KEY,
            { expiresIn: "24h" }
        );

        res.json({ token, username: user.username, userId: user._id });
    } catch (err) {
        res.status(500).json({ message: "Ошибка входа" });
    }
};
