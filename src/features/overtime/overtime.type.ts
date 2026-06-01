import type { EmployeeRes } from "../employee/employee.type";

// ===== RESPONSE =====
export interface OvertimeRes {
  id: number;
  workDate: string; // DateOnly -> string
  from: string; // TimeOnly -> string
  to: string;
  reason: string;
  isApproved: number;
  employee: EmployeeRes;
  overtimeStatus: number;
}

export interface OvertimeCreateReq {
  workDate: string;
  from: string;
  to: string;
  reason: string;
  employeeId: number;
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

export const OvertimeStatusLabel: Record<OvertimeStatus, string> = {
  [OvertimeStatus.PENDING]: "Pending",
  [OvertimeStatus.APPROVED]: "Approved",
  [OvertimeStatus.REJECTED]: "Rejected",
};
