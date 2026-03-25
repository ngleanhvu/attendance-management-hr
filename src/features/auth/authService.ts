import axiosClient from "../../app/axiosClient"
import type { ApiResponse } from "../../shared/utils/ApiResponse"
import type { LoginReq, LoginRes } from "./auth.type"

export const loginApi = async (req: LoginReq): Promise<ApiResponse<LoginRes>> => {
    const res = await axiosClient.post("/accounts/login", req)
    return res.data
}

