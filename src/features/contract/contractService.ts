import axiosClient from "../../app/axiosClient";
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { ContractCreateReq, ContractRes } from "./contract.type";

export const createApi = async (
  req: ContractCreateReq,
): Promise<ApiResponse<ContractRes>> => {
  const res = await axiosClient.post("/contracts", req);
  return res.data;
};

export const updateApi = async (
  req: ContractCreateReq,
  id: number,
): Promise<ApiResponse<ContractRes>> => {
  const res = await axiosClient.put(`/contracts/${id}`, req);
  return res.data;
};

export const listApi = async (
  paramStr: string,
): Promise<ApiResponse<ContractRes>> => {
  const res = await axiosClient.get(`/contracts?${paramStr}`);
  return res.data;
};

export const deleteApi = async (
  id: number,
): Promise<ApiResponse<ContractRes>> => {
  const res = await axiosClient.delete(`/contracts/${id}`);
  return res.data;
};

export const updateStatus = async (
  id: number,
  contractStatus: number,
): Promise<ApiResponse<ContractRes>> => {
  const res = await axiosClient.put(
    `/contracts/${id}/status/${contractStatus}`,
  );
  return res.data;
};
