import type { EmployeeRes } from "../employee/employee.type";

// ===== ENUM =====
export enum LeaveStatus {
  PENDING = 1,
  APPROVED = 2,
  REJECTED = 3,
}

export enum LeaveRequestType {
  FULLDAY = 1,
  PART_DAY_AM = 2,
  PART_DAY_PM = 3,
}

// ===== LABEL (optional - để hiển thị UI) =====
export const LeaveStatusLabel: Record<LeaveStatus, string> = {
  [LeaveStatus.PENDING]: "Pending",
  [LeaveStatus.APPROVED]: "Approved",
  [LeaveStatus.REJECTED]: "Rejected",
};

export const LeaveRequestTypeLabel: Record<LeaveRequestType, string> = {
  [LeaveRequestType.FULLDAY]: "Full Day",
  [LeaveRequestType.PART_DAY_AM]: "Morning",
  [LeaveRequestType.PART_DAY_PM]: "Afternoon",
};

// ===== RESPONSE =====
export interface LeaveRequestRes {
  id: number;
  fromDate: string; // ISO string
  toDate: string;
  totalDays: number;
  reason: string;
  leaveStatus: LeaveStatus;
  createdDate: string;
  approvedDate?: string | null;
  rejectReason?: string | null;
  employee: EmployeeRes;
  leaveRequestType: LeaveRequestType;
  totalLeavingRequest: number;
  leavedDays: number;
}

// ===== FILTER REQUEST =====
export interface LeaveRequestFilterReq {
  fromDate?: string; // yyyy-MM-dd hoặc ISO
  toDate?: string;
  leaveStatus?: LeaveStatus;
  employeeId?: number;
}
