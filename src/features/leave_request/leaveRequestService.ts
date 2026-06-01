import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type {
  LeaveRequestFilterReq,
  LeaveRequestRes,
} from "./leave.request.type";
import axiosClient from "../../app/axiosClient";
import type { LeaveRequestCreateReq } from "../client/LeaveRequestCreateForm";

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

export const createApi = async (data: LeaveRequestCreateReq) => {
  const res = await axiosClient.post(`/leave-requests`, data);
  return res.data;
};

export const deleteApi = async (id: number) => {
  const res = await axiosClient.delete(`/leave-requests/${id}`);
  return res.data;
};
