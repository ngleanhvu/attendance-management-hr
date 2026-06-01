import type { EmployeeRes } from "../employee/employee.type";

export interface LoginReq {
  username: string;
  password: string;
}

export interface LoginRes {
  token: string;
  info: EmployeeRes;
  accountId: number;
  role: string;
}
