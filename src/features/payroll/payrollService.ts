import axiosClient from "../../app/axiosClient";
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type {
  PayrollCalculateReq,
  PayrollDetailRes1,
  PayrollFilterReq,
  PayrollRes,
} from "./payroll.type";

export const listApi = async (
  params: { page: number; search: string } & PayrollFilterReq,
): Promise<ApiResponse<PagedResult<PayrollRes>>> => {
  const res = await axiosClient.get("/payrolls", {
    params,
  });
  console.log("API response:", res.data); // Debug log
  return res.data;
};

export const getApi = async (
  id: number,
): Promise<ApiResponse<PayrollDetailRes1>> => {
  const res = await axiosClient.get(`/payrolls/${id}`);
  console.log("Get API response:", res.data); // Debug log
  return res.data;
};

export const calculateApi = async (
  req: PayrollCalculateReq,
): Promise<ApiResponse<void>> => {
  const res = await axiosClient.post(`/payrolls`, req);
  return res.data;
};

export const approveApi = async (
  req: PayrollCalculateReq,
): Promise<ApiResponse<void>> => {
  const res = await axiosClient.patch(`/payrolls/approve`, req);
  return res.data;
};

export const exportApi = async (payrollId: number): Promise<Blob> => {
  const res = await axiosClient.get(`/exports/${payrollId}`, {
    responseType: "blob",
  });

  return res.data;
};

export const deleteApi = async (id: number): Promise<ApiResponse<string>> => {
  const res = await axiosClient.delete(`/payrolls/${id}`);
  return res.data;
};
