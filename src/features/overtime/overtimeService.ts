import axiosClient from "../../app/axiosClient";
import type { OvertimeFilterReq } from "./overtime.type";


// ===== LIST =====
export const listApi = async (
  params: { page?: number; search?: string },
  filter: OvertimeFilterReq
) => {
  const res = await axiosClient.get("/overtimes", {
    params: {
      ...params,
      ...filter,
    },
  });
  return res.data;
};

// ===== UPDATE STATUS =====
export const updateStatusApi = async (id: number, status: number) => {
  const res = await axiosClient.patch(`/overtimes/${id}/status/${status}`);
  return res.data;
};