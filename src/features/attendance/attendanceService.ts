import axiosClient from "../../app/axiosClient";
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type {
  AttendanceRes,
  AttendanceFilterReq,
  EmployeeRecognitionCreateReq,
} from "./attendance.type";

export const listApi = async (
  paramStr: string,
  filter: AttendanceFilterReq,
): Promise<ApiResponse<PagedResult<AttendanceRes>>> => {
  const res = await axiosClient.get(`/attendances?${paramStr}`, {
    params: filter,
  });
  return res.data;
};

export const registerFaceApi = async (
  data: EmployeeRecognitionCreateReq,
): Promise<ApiResponse<void>> => {
  const res = await axiosClient.post("/recognitions", data);
  return res.data;
};

export const checkInFaceApi = async (
  data: EmployeeRecognitionCreateReq,
): Promise<ApiResponse<string>> => {
  const res = await axiosClient.post("/recognitions/check-in", data);
  return res.data;
};
