import axiosClient from "../../app/axiosClient";
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type { DepartmentCreateReq, DepartmentRes } from "./department.type";

export const createApi = async (data: DepartmentCreateReq): Promise<ApiResponse<DepartmentRes>> => {
    const res = await axiosClient.post("/departments", data)
    return res.data
}

export const updateApi = async (data: DepartmentCreateReq, id: number): Promise<ApiResponse<DepartmentRes>> => {
    const res = await axiosClient.put(`/departments/${id}`, data)
    return res.data
}

export const listApi = async (paramStr: string): Promise<ApiResponse<PagedResult<DepartmentRes>>> => {
    const res = await axiosClient.get(`/departments?${paramStr}`)
    return res.data
}

export const deleteApi = async (id: number): Promise<ApiResponse<DepartmentRes>> => {
    const res = await axiosClient.delete(`/departments/${id}`)
    return res.data
}