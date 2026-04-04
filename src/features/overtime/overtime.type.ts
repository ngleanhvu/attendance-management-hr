import type { EmployeeRes } from "../employee/employee.type";

// ===== RESPONSE =====
export interface OvertimeRes {
  id: number;
  workDate: string; // DateOnly -> string
  from: string;     // TimeOnly -> string
  to: string;
  reason: string;
  isApproved: number;
  employee: EmployeeRes;
}

// ===== FILTER =====
export interface OvertimeFilterReq {
  employeeId?: number;
  workDate?: string;
  isApproved?: number;
}

export enum OvertimeStatus {
  PENDING = 1,
  APPROVED = 2,
  REJECTED = 3,
}