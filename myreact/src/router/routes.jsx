import { createBrowserRouter } from "react-router-dom"
import Login from "../pages/Login"
import Home from "../pages/Home"
import ProtectedRoute from "./protected.jsx"
import Register from "../pages/Register.jsx"
import Profile from "../pages/Profile.jsx"
import Post from "../pages/Post.jsx"

export const router = createBrowserRouter([
    {
        path: '/',
        element:<Login />
    },
    {
        path: '/login',
        element:<Login />
    },
    {
        path: '/register',
        element:<Register />
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                path: '/home',
                element: <Home />
            },
            {
                path: '/profile/:username',
                element: <Profile />
            },
            {
                path: '/posts',
                element: <Post />
            },
        ]
    }
])