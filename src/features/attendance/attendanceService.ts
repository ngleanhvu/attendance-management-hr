import axiosClient from "../../app/axiosClient";
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type { AttendanceRes, AttendanceFilterReq } from "./attendance.type";

export const listApi = async (paramStr: string, filter: AttendanceFilterReq): Promise<ApiResponse<PagedResult<AttendanceRes>>> => {
    const res = await axiosClient.get(`/attendances?${paramStr}`, {params: filter})
    return res.data
}