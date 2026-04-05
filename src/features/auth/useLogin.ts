import { useMutation } from "@tanstack/react-query"
import type { LoginReq, LoginRes } from "./auth.type"
import { loginApi } from "./authService"
import type { ApiResponse } from "../../shared/utils/ApiResponse"
import { useAuth } from "../../shared/context/AuthContext"
import { useNavigate } from "react-router-dom"

export const useLogin = () => {
    const { login } = useAuth()
    const navigate = useNavigate()

    return useMutation<ApiResponse<LoginRes>, any, LoginReq>({
        mutationFn: loginApi,
        onSuccess: (data) => {
            console.log("Login success")
            login(data.data)
            navigate("/departments") 
        },
        onError: (error) => {
            console.log(error)
            alert(error?.response?.data?.Message || "Login failed")
        }
    })
}