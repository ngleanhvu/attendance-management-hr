// ===== ENUM =====
export enum ContractStatus {
  ACTIVE = 1,
  EXPIRED = 2,
  NOT_ACTIVE = 3,
}

export enum ContractType {
  PROBATION = 1,
  FIXED_TERM = 2,
  INDEFINITE_TERM = 3,
  SEASONAL = 4,
  INTERNSHIP = 5,
}

// ===== LABEL =====
export const ContractStatusLabel: Record<ContractStatus, string> = {
  [ContractStatus.ACTIVE]: "Đang hiệu lực",
  [ContractStatus.EXPIRED]: "Hết hạn",
  [ContractStatus.NOT_ACTIVE]: "Không có hiệu lực",
};

export const ContractTypeLabel: Record<ContractType, string> = {
  [ContractType.PROBATION]: "Thử việc",
  [ContractType.FIXED_TERM]: "Có thời hạn",
  [ContractType.INDEFINITE_TERM]: "Không thời hạn",
  [ContractType.SEASONAL]: "Thời vụ",
  [ContractType.INTERNSHIP]: "Thực tập",
};

// ===== OPTIONS =====
export const ContractTypeOptions = Object.values(ContractType)
  .filter((v) => typeof v === "number")
  .map((value) => ({
    value,
    label: ContractTypeLabel[value as ContractType],
  }));

export const ContractStatusOptions = Object.values(ContractStatus)
  .filter((v) => typeof v === "number")
  .map((value) => ({
    value,
    label: ContractStatusLabel[value as ContractStatus],
  }));

// ===== REQUEST =====
export interface ContractCreateReq {
  contractNumber: string;
  contractType: number;

  startDate: string;
  endDate?: string;

  baseSalary: number;

  allowanceLunchBreak?: number;
  allowancePark?: number;

  overTimeRate?: number;
  totalLeavingsPerMonth?: number;

  tax?: number;
  workingPerMonth?: number;

  contractStatus: number;

  description?: string;
  signedDate?: string;

  employeeId: number;
}

// ===== RESPONSE =====
export interface ContractRes {
  id: number;

  contractNumber: string;
  contractType: ContractType;

  startDate: string;
  endDate?: string;

  baseSalary: number;

  allowanceLunchBreak: number;
  allowancePark: number;

  overTimeRate: number;
  totalLeavingsPerMonth: number;

  tax: number;
  workingPerMonth: number;

  contractStatus: ContractStatus;

  description?: string;
  signedDate?: string;

  employeeId: number;

  employee?: {
    id: number;
    fullName: string;
    email: string;
  };
}