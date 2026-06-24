import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import NoInternetPage from '@pages/NoInternetPage/NoInternetPage';
import { AuthProvider } from "@context/AuthContext";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <NoInternetPage>
            <AuthProvider>
                <RouterProvider router={router} />
            </AuthProvider>
        </NoInternetPage>
    </StrictMode>,
);
