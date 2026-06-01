import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Box, CircularProgress, Typography, Chip } from "@mui/material";
import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import LeaveRequestCreateForm from "./LeaveRequestCreateForm";
// ===== TYPES =====
import {
    type LeaveRequestRes,
    LeaveStatus,
    LeaveStatusLabel,
    LeaveRequestType,
    LeaveRequestTypeLabel,
    type LeaveRequestFilterReq,
} from "./../leave_request/leave.request.type";

// ===== API =====
import { listApi } from "./../leave_request/leaveRequestService";

const LeaveRequestListClient = () => {
    const [page, setPage] = useState<number>(1);
    const [search, setSearch] = useState<string>("");

    // ✅ FIX: thêm filter state
    const [filter, setFilter] = useState<LeaveRequestFilterReq>({});
    // ===== QUERY =====
    const { data, isLoading, isError } = useQuery({
        queryKey: ["leave-requests", page, search, filter],
        queryFn: () => listApi({ page, search }, filter),
        keepPreviousData: true,
    });
    // ===== COLUMNS =====
    const columns = [
        { key: "id", label: "ID" },
        {
            key: "employee",
            label: "Nhân viên",
            render: (row: LeaveRequestRes) => row.employee?.fullname,
        },
        {
            key: "fromDate",
            label: "Từ ngày",
            render: (row: LeaveRequestRes) =>
                new Date(row.fromDate).toLocaleDateString(),
        },
        {
            key: "toDate",
            label: "Đến ngày",
            render: (row: LeaveRequestRes) =>
                new Date(row.toDate).toLocaleDateString(),
        },
        { key: "totalDays", label: "Số ngày nghỉ" },
        {
            key: "leaveStatus",
            label: "Trạng thái",
            render: (row: LeaveRequestRes) => {
                const status = row.leaveStatus as LeaveStatus;

                const colorMap: any = {
                    [LeaveStatus.PENDING]: "warning",
                    [LeaveStatus.APPROVED]: "success",
                    [LeaveStatus.REJECTED]: "error",
                };

                return (
                    <Chip
                        label={LeaveStatusLabel[status]}
                        color={colorMap[status]}
                        size="small"
                    />
                );
            },
        },
        { key: "reason", label: "Lý do" }
    ];

    return (
        <Box>
            {/* ===== HEADER ===== */}
            <Box display="flex" justifyContent="space-between" mb={2}>
                <SearchBox
                    value={search}
                    onChange={(value) => {
                        setSearch(value);
                        setPage(1);
                    }}
                    placeholder="Tìm kiếm đơn nghỉ phép"
                    width={250}
                />
                {/* RIGHT: create button */}
                <LeaveRequestCreateForm />
            </Box>

            {/* ===== CONTENT ===== */}
            {isLoading ? (
                <CircularProgress />
            ) : isError ? (
                <Typography color="error">Đã có lỗi xảy ra!</Typography>
            ) : (
                <CommonTable
                    title="Danh sách đơn nghỉ phép"
                    data={data?.data?.items || []}
                    columns={columns}
                />
            )}

            {/* ===== PAGINATION ===== */}
            <TablePagination
                page={page}
                totalPages={Math.ceil(
                    (data?.data?.total || 0) / (data?.data?.pageSize || 1),
                )}
                onChange={(value) => setPage(Number(value))}
            />

        </Box>
    );
};

export default LeaveRequestListClient;
