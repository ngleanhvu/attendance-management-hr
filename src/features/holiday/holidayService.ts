import axiosClient from "../../app/axiosClient";
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type { HolidayCreateReq, HolidayRes } from "./holiday.type";

export const createApi = async (req: HolidayCreateReq): Promise<ApiResponse<HolidayRes>> => {
    const res = await axiosClient.post("/holidays", req)
    return res.data
}

export const updateApi = async (req: HolidayCreateReq, id: number): Promise<ApiResponse<HolidayRes>> => {
    const res = await axiosClient.put(`/holidays/${id}`, req)
    return res.data
}

export const listApi = async (paramStr: string): Promise<ApiResponse<PagedResult<HolidayRes>>> => {
    const res = await axiosClient.get(`/holidays?${paramStr}`)
    return res.data
}

export const deleteApi = async (id: number): Promise<ApiResponse<HolidayRes>> => {
    const res = await axiosClient.delete(`/holidays/${id}`)
    return res.data
}