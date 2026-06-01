// src/layouts/GuestLayout.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const GuestLayout = () => {
    const { user } = useAuth();

    if (user?.token) {
        // Redirect theo role sau khi login
        const defaultPath = user.role === "Nhân viên nhân sự" ? "/departments" : "/employees/leave-requests";
        return <Navigate to={defaultPath} replace />;
    }

    return <Outlet />;
};

export default GuestLayout;