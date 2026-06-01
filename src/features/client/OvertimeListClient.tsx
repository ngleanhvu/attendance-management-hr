import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Box, Chip, CircularProgress, Typography } from "@mui/material";
import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import OvertimeCreateForm from "./OvertimeCreateForm";
import { listApi } from "../overtime/overtimeService";
import { OvertimeStatus, OvertimeStatusLabel } from "../overtime/overtime.type";

// ===== TYPE =====
export interface OvertimeRes {
    id: number;
    workDate: string;
    from: string;
    to: string;
    reason: string;
    employee: {
        fullname: string;
    };
    overtimeStatus: number;
}

// ===== COMPONENT =====
const OvertimeListClient = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");

    const { data, isLoading, isError } = useQuery({
        queryKey: ["overtimes", page, search],
        queryFn: () => listApi({ page, search }),
        keepPreviousData: true
    });

    const columns = [
        { key: "id", label: "ID" },
        {
            key: "employee",
            label: "Nhân viên",
            render: (row: OvertimeRes) => row.employee?.fullname
        },
        {
            key: "workDate",
            label: "Ngày làm",
            render: (row: OvertimeRes) =>
                new Date(row.workDate).toLocaleDateString()
        },
        { key: "from", label: "Từ giờ" },
        { key: "to", label: "Đến giờ" },
        { key: "reason", label: "Lý do" },
        {
            key: "overtimeStatus",
            label: "Trạng thái",
            render: (row: OvertimeRes) => {
                const status = row.overtimeStatus as OvertimeStatus;

                const colorMap: any = {
                    [OvertimeStatus.PENDING]: "warning",
                    [OvertimeStatus.APPROVED]: "success",
                    [OvertimeStatus.REJECTED]: "error",
                };

                return (
                    <Chip
                        label={OvertimeStatusLabel[status]}
                        color={colorMap[status]}
                        size="small"
                    />
                );
            },
        },
    ];

    return (
        <Box>
            {/* HEADER */}
            <Box display="flex" justifyContent="space-between" mb={2}>
                <SearchBox
                    value={search}
                    onChange={(val) => {
                        setSearch(val);
                        setPage(1);
                    }}
                    placeholder="Tìm kiếm tăng ca"
                    width={250}
                />

                <OvertimeCreateForm />
            </Box>

            {/* CONTENT */}
            {isLoading ? (
                <CircularProgress />
            ) : isError ? (
                <Typography color="error">Có lỗi xảy ra</Typography>
            ) : (
                <CommonTable
                    title="Danh sách tăng ca"
                    data={data?.data?.items || []}
                    columns={columns}
                />
            )}

            {/* PAGINATION */}
            <TablePagination
                page={page}
                totalPages={Math.ceil(
                    (data?.data?.total || 0) / (data?.data?.pageSize || 1)
                )}
                onChange={(value) => setPage(Number(value))}
            />
        </Box>
    );
};

export default OvertimeListClient;