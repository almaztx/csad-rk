import Home from "../pages/Home";
import Login from "../pages/Login";
import Profile from "../pages/Profile";
import AnimeDetails from "../pages/AnimeDetails";

import { HOME, ANIME_DETAIL, AUTH, PROFILE } from "./consts";

export const routes = [
    {
        path: HOME,
        element: <Home />,
    },
    {
        path: AUTH,
        element: <Login />,
    },
    {
        path: PROFILE,
        element: <Profile />,
    },
    {
        path: ANIME_DETAIL,
        element: <AnimeDetails />,
    },
];
