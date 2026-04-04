
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type {
  LeaveRequestFilterReq,
  LeaveRequestRes,
} from "./leave.request.type";
import axiosClient from "../../app/axiosClient";

export const listApi = async (
  params: {
    page?: number;
    search?: string;
  },
  filter: LeaveRequestFilterReq,
): Promise<ApiResponse<PagedResult<LeaveRequestRes>>> => {
  const res = await axiosClient.get(`/leave-requests`, {
    params: {
      ...params,
      ...filter,
    },
  });
  return res.data;
};

export const updateStatusApi = async (
  id: number,
  payload: {
    leaveStatus: number;
    reason?: string;
    rejectReason?: string;
  },
) => {
  const res = await axiosClient.put(`/leave-requests/${id}/status`, payload);
  return res.data;
};
