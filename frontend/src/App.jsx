import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import { AppRoute } from "./utils/AppRoute";

export default function Layout() {
    const { user } = useContext(AuthContext);

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-950">
                <nav className="flex h-16 items-center justify-between px-6 md:px-12">
                    <div className="flex items-center gap-10">
                        <Link
                            to="/"
                            className="text-2xl font-black text-orange-500"
                        >
                            MyCrunchyroll
                        </Link>

                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                isActive
                                    ? "text-orange-500 font-medium"
                                    : "text-gray-400 hover:text-white transition"
                            }
                        >
                            Главная
                        </NavLink>
                    </div>

                    <div>
                        {user ? (
                            <NavLink
                                to="/profile"
                                className={({ isActive }) =>
                                    isActive
                                        ? "text-orange-500 font-medium"
                                        : "text-gray-300 hover:text-orange-500 transition"
                                }
                            >
                                {user.username}
                            </NavLink>
                        ) : (
                            <Link
                                to="/login"
                                className="rounded-lg bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-500 transition"
                            >
                                Войти
                            </Link>
                        )}
                    </div>
                </nav>
            </header>

            <main className="min-h-screen bg-gray-900">
                <AppRoute />
            </main>
        </>
    );
}
