// src/layouts/AuthLayout.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AuthLayout = () => {
    const { user } = useAuth();

    if (!user?.token) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

export default AuthLayout;