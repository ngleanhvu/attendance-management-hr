import type { EmployeeRes } from "../employee/employee.type";

// attendance.type.ts
export enum AttendanceStatus {
  PRESENT = 1,
  LATE = 2,
}

export interface AttendanceRes {
  id: number;
  workDate: Date;
  checkIn: Date;
  checkOut: Date;
  attendanceStatus: number;
  employee: EmployeeRes;
}

export const AttendanceStatusLabel: Record<AttendanceStatus, string> = {
  [AttendanceStatus.PRESENT]: "Present",
  [AttendanceStatus.LATE]: "Late",
};

export interface AttendanceFilterReq {
  checkIn?: string;
  checkOut?: string;
  month?: number;
  year?: number;
  attendanceStatus?: number;
  fromDate?: string;
  toDate?: string;
  employeeId?: number;
}

export interface EmployeeRecognitionCreateReq {
  email?: string;
  embeddingImage: number[];
}
