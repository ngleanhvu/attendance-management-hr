// payroll.type.ts

export interface PayrollFilterReq {
  month?: number;
  year?: number;
  status?: number;
  keyword?: string;
  from?: number;
  to?: number;
}

export interface EmployeeRes {
  id: number;
  fullname: string;
}

export interface PayrollRes {
  id: number;
  month: number;
  year: number;

  totalWorkingDaysInMonth: number;
  actualWorkingDays: number;
  totalHours: number;
  overtimeHours: number;

  basicSalary: number;
  allowance: number;
  bonus: number;
  holidays: number;
  deduction: number;

  tax: number;
  insurance: number;

  grossSalary: number;
  netSalary: number;

  payrollStatus: string;
  paidDate?: string;
  createdDate: string;
  note?: string;

  employee: EmployeeRes;

  details?: PayrollDetailRes[];
}

export interface PayrollDetailRes {
  id: number;
  amount: number;
  description: string;
  type: string; // BONUS | DEDUCTION | ALLOWANCE
}

export interface PayrollDetailRes1 {
  payroll: PayrollRes;
  payrollList: PayrollDetailRes[];
}
export interface PayrollCalculateReq {
  month: number;
  year: number;
}
