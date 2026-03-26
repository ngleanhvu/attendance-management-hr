export interface HolidayCreateReq {
    name: string,
    totalDay: number,
    description: string,
    month: number, 
    year: number,
    fromDate: Date,
    toDate: Date
}

export interface HolidayRes {
    id: number
    name: string,
    totalDay: number,
    description: string,
    month: number, 
    year: number,
    fromDate: Date,
    toDate: Date
}