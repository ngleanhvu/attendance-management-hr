export interface LoginReq {
    username: string;
    password: string
}

export interface LoginRes {
    token: string,
    employeeId: number,
    accountId: number,
    role: string
}