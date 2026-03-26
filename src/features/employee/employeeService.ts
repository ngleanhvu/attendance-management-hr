import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { EmployeeCreateReq, EmployeeDetailRes, EmployeeRes } from "./employee.type";
import axiosClient from "../../app/axiosClient";
import type { PagedResult } from "../../shared/utils/PagedResult";

export const createApi = async (req: FormData): Promise<ApiResponse<EmployeeRes>> => {
    const res = await axiosClient.post(`/employees`, req)
    return res.data
}

export const updateApi = async (id: number, req: EmployeeCreateReq): Promise<ApiResponse<EmployeeRes>> => {
    const res = await axiosClient.put(`/employees/${id}`, req)
    return res.data
}

export const listApi = async (paramStr: string): Promise<ApiResponse<PagedResult<EmployeeRes>>> => {
    const res = await axiosClient.get(`/employees?${paramStr}`)
    return res.data
}

export const deleteApi = async (id: number): Promise<ApiResponse<PagedResult<EmployeeRes>>> => {
    const res = await axiosClient.get(`/employees/${id}`)
    return res.data 
}

export const getApi = async(id: number): Promise<ApiResponse<EmployeeDetailRes>> => {
    const res = await axiosClient.get(`/employees/${id}`)
    return res.data
}