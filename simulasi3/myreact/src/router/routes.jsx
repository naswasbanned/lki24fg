import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./protected";
import Login from "../pages/Login";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Login />
    },
    {
        element:<ProtectedRoute />,
        children: [
            {

            },
        ]
    }

])