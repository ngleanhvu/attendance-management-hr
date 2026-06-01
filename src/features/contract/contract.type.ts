// ===== ENUM =====
export enum ContractStatus {
  ACTIVE = 1,
  EXPIRED = 2,
  NOT_ACTIVE = 3,
}

export enum ContractType {
  PROBATION = 1,
  OFFICIAL = 2,
  INTERNSHIP = 3,
}

// ===== LABEL =====
export const ContractStatusLabel: Record<ContractStatus, string> = {
  [ContractStatus.ACTIVE]: "Đang hiệu lực",
  [ContractStatus.EXPIRED]: "Hết hạn",
  [ContractStatus.NOT_ACTIVE]: "Không hiệu lực",
};

export const ContractTypeLabel: Record<ContractType, string> = {
  [ContractType.PROBATION]: "Thử việc",
  [ContractType.OFFICIAL]: "Chính thức",
  [ContractType.INTERNSHIP]: "Thực tập",
};

// ===== OPTIONS =====
export const ContractStatusOptions: {
  value: ContractStatus;
  label: string;
}[] = [
  {
    value: ContractStatus.ACTIVE,
    label: ContractStatusLabel[ContractStatus.ACTIVE],
  },
  {
    value: ContractStatus.EXPIRED,
    label: ContractStatusLabel[ContractStatus.EXPIRED],
  },
  {
    value: ContractStatus.NOT_ACTIVE,
    label: ContractStatusLabel[ContractStatus.NOT_ACTIVE],
  },
];

export const ContractTypeOptions: {
  value: ContractType;
  label: string;
}[] = [
  {
    value: ContractType.PROBATION,
    label: ContractTypeLabel[ContractType.PROBATION],
  },
  {
    value: ContractType.OFFICIAL,
    label: ContractTypeLabel[ContractType.OFFICIAL],
  },
  {
    value: ContractType.INTERNSHIP,
    label: ContractTypeLabel[ContractType.INTERNSHIP],
  },
];

// ===== REQUEST =====
export interface ContractCreateReq {
  contractNumber: string;
  contractType: ContractType;

  startDate: string;
  endDate?: string;

  baseSalary: number;

  allowanceLunchBreak?: number;
  allowancePark?: number;

  overTimeRate?: number;
  totalLeavingsPerMonth?: number;

  tax?: number;
  workingPerMonth?: number;

  contractStatus: ContractStatus;

  description?: string;
  signedDate?: string;

  employeeId: number;
}

// ===== UPDATE REQUEST =====
export interface ContractUpdateReq {
  contractNumber?: string;
  contractType?: ContractType;

  startDate?: string;
  endDate?: string;

  baseSalary?: number;

  allowanceLunchBreak?: number;
  allowancePark?: number;

  overTimeRate?: number;
  totalLeavingsPerMonth?: number;

  tax?: number;
  workingPerMonth?: number;

  contractStatus?: ContractStatus;

  description?: string;
  signedDate?: string;

  employeeId?: number;
}

// ===== FILTER REQUEST =====
export interface ContractFilterReq {
  contractType?: ContractType;
  contractStatus?: ContractStatus;
  employeeId?: number;
  fromDate?: string;
  toDate?: string;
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

// ===== HELPER FUNCTIONS =====
export const getContractStatusLabel = (status?: ContractStatus): string => {
  if (!status) return "Không xác định";
  return ContractStatusLabel[status] || "Không xác định";
};

export const getContractTypeLabel = (type?: ContractType): string => {
  if (!type) return "Không xác định";
  return ContractTypeLabel[type] || "Không xác định";
};
