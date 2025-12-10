import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (
            !formData.email ||
            !formData.password ||
            (isRegister && !formData.username)
        ) {
            alert("Заполните все поля");
            return;
        }

        setLoading(true);
        try {
            if (isRegister) {
                await api.post("/auth/register", formData);
                alert("Регистрация успешна! Теперь войдите");
                setIsRegister(false);
                setFormData({ ...formData, username: "", password: "" });
            } else {
                const res = await api.post("/auth/login", {
                    email: formData.email,
                    password: formData.password,
                });
                login({ username: res.data.username }, res.data.token);
                navigate("/");
            }
        } catch (err) {
            alert(err.response?.data?.message || "Ошибка сервера");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
                        MyCrunchyroll
                    </h1>
                    <p className="text-xl text-gray-400">
                        {isRegister ? "Создай аккаунт" : "С возвращением!"}
                    </p>
                </div>

                <div className="bg-gray-800/50 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-gray-700">
                    <h2 className="text-3xl font-bold text-white text-center mb-8">
                        {isRegister ? "Регистрация" : "Вход"}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {isRegister && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Имя пользователя
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="crunchyfan123"
                                    className="w-full px-5 py-5 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                                    required={isRegister}
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                className="w-full px-5 py-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Пароль
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                className="w-full px-5 py-4 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform
                ${
                    loading
                        ? "bg-gray-600 cursor-not-allowed"
                        : "bg-orange-600 hover:bg-orange-500 active:scale-95 hover:shadow-xl"
                } text-white`}
                        >
                            {loading
                                ? "Подождите..."
                                : isRegister
                                ? "Зарегистрироваться"
                                : "Войти"}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <button
                            type="button"
                            onClick={() => setIsRegister(!isRegister)}
                            className="text-orange-400 hover:text-orange-300 font-medium transition underline-offset-4 hover:underline"
                        >
                            {isRegister
                                ? "Уже есть аккаунт? Войти"
                                : "Нет аккаунта? Зарегистрироваться"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
