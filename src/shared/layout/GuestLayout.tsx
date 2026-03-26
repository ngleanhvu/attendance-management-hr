import { Navigate, Outlet } from "react-router-dom"

const GuestLayout = () => {
    const userStr = localStorage.getItem("user");
    const token = userStr ? JSON.parse(userStr).token : null;

    if (token) {
        return <Navigate to="/departments" replace />
    }

    return <Outlet />
}

export default GuestLayout