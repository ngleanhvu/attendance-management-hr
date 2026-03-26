import type { DepartmentRes } from "../department/department.type"
import type { PositionRes } from "../position/position.type"

export interface EmployeeRes {
    id: number,
    code: string,
    email: string,
    gender: boolean,
    userStatus: number,
    fullname: string,
    thumbnail: string
}

export interface EmployeeDetailRes {
    id: number,
    code: string,
    email: string,
    gender: boolean,
    userStatus: number,
    fullname: string,
    thumbnail: string,
    dateOfBirth: Date,
    identityNumber: string,
    address: string,
    phone: string,
    department: DepartmentRes,
    position: PositionRes,
    hireDate: Date
}

export interface EmployeeCreateReq {
    fullname: string,
    gender: boolean,
    email: string,
    dateOfBirth: Date,
    identityNumber: string,
    address: string,
    phone: string,
    hiredDate: Date,
    departmentId: number,
    positionId: number,
    thumbnail: File
}
