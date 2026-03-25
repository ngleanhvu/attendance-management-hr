import { Navigate, Outlet } from "react-router-dom"

const AuthLayout = () => {
    const userStr = localStorage.getItem("user");
    const token = userStr ? JSON.parse(userStr).token : null;   

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

export default AuthLayout