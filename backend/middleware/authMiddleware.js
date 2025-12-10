const jwt = require("jsonwebtoken");

const SECRET_KEY = "my_super_secret_key_for_coursework";

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];

    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Нет токена доступа" });
    }

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Токен недействителен" });
        }

        req.user = user;
        next();
    });
};

module.exports = { authenticateToken, SECRET_KEY };
