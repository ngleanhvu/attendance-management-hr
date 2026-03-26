import axiosClient from "../../app/axiosClient";
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type { DepartmentRes } from "../department/department.type";
import type { PositionCreateReq, PositionRes } from "./position.type";

export const createApi = async (req: PositionCreateReq): Promise<ApiResponse<DepartmentRes>> => {
    const res = await axiosClient.post("/positions", req)
    return res.data
}

export const updateApi = async (id: number, req: PositionCreateReq): Promise<ApiResponse<DepartmentRes>> => {
    const res = await axiosClient.put(`/positions/${id}`, req)
    return res.data
}

export const listApi = async (paramStr: string): Promise<ApiResponse<PagedResult<PositionRes>>> => {
    const res = await axiosClient.get(`/positions?${paramStr}`)
    return res.data
}

export const deleteApi = async (id: number): Promise<ApiResponse<PositionRes>> => {
    const res = await axiosClient.delete(`/positions/${id}`)
    return res.data
}