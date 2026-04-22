import { useState } from "react";
import {
    useQuery,
    useQueryClient,
    useMutation,
} from "@tanstack/react-query";

import {
    Box,
    CircularProgress,
    Typography,
    Chip,
    Button,
} from "@mui/material";

import { listApi, calculateApi, approveApi } from "./payrollService";
import PayrollDetailDrawer from "./PayrollDetailDrawer";
import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import PayrollFilter from "./PayrollFilter";

import type {
    PayrollRes,
    PayrollFilterReq,
    PayrollCalculateReq,
} from "./payroll.type";

const PayrollList = () => {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<PayrollFilterReq>({});
    const [selectedPayrollId, setSelectedPayrollId] = useState<number | null>(null);
    const [openDetail, setOpenDetail] = useState(false);
    const queryClient = useQueryClient();
    // ================= QUERY =================
    const { data, isLoading, isError } = useQuery({
        queryKey: ["leave-requests", page, search, filter],
        queryFn: () =>
            listApi({
                page,
                search,
                ...filter,
            }),
        keepPreviousData: true,
    });

    // ================= MUTATION =================
    const calculateMutation = useMutation({
        mutationFn: (payload: PayrollCalculateReq) =>
            calculateApi(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["payrolls"] });
            alert("Tính lương thành công!");
        },
    });

    const handleCalculatePayroll = () => {
        const now = new Date();

        calculateMutation.mutate({
            month: now.getMonth() + 1,
            year: now.getFullYear(),
        });
    };

    const approveMutation = useMutation({
        mutationFn: (payload: PayrollCalculateReq) =>
            approveApi(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["payrolls"] });
            alert("Tính lương thành công!");
        },
    });

    const handleApprovePayroll = () => {
        const now = new Date();

        approveMutation.mutate({
            month: now.getMonth() + 1,
            year: now.getFullYear(),
        });
    }

    // ================= TABLE =================
    const columns = [
        { key: "id", label: "ID" },

        {
            key: "employee",
            label: "Nhân viên",
            render: (row: PayrollRes) =>
                row.employee?.fullname ?? "-",
        },

        { key: "month", label: "Tháng" },
        { key: "year", label: "Năm" },

        {
            key: "totalHours",
            label: "Tổng giờ",
        },

        {
            key: "overtimeHours",
            label: "OT",
        },

        {
            key: "grossSalary",
            label: "Lương gross",
            render: (row: PayrollRes) =>
                row.grossSalary?.toLocaleString?.() ?? "-",
        },

        {
            key: "netSalary",
            label: "Lương net",
            render: (row: PayrollRes) =>
                row.netSalary?.toLocaleString?.() ?? "-",
        },

        {
            key: "payrollStatus",
            label: "Trạng thái",
            render: (row: PayrollRes) => {
                let label = "";
                let color: "default" | "success" | "warning" | "info" = "default";

                switch (row.payrollStatus) {
                    case "PENDING":
                        label = "Chờ duyệt";
                        color = "warning";
                        break;
                    case "APPROVED":
                        label = "Đã duyệt";
                        color = "info";
                        break;
                    case "PAID":
                        label = "Đã trả";
                        color = "success";
                        break;
                    default:
                        label = "Không xác định";
                        color = "default";
                }

                return <Chip label={label} color={color} size="small" />;
            }
        },

        {
            key: "paidDate",
            label: "Ngày trả",
            render: (row: PayrollRes) =>
                row.paidDate
                    ? new Date(row.paidDate).toLocaleDateString()
                    : "-",
        },
        {
            key: "action",
            label: "Hành động",
            render: (row: PayrollRes) => (
                <Button
                    size="small"
                    variant="outlined"
                    onClick={() => {
                        setSelectedPayrollId(row.id);
                        setOpenDetail(true);
                    }}
                >
                    Xem chi tiết
                </Button>
            ),
        },

    ];

    return (
        <Box>
            {/* HEADER */}
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
                gap={2}
                flexWrap="wrap"
            >
                <Box display="flex" justifyContent="flex-start" mb={2}>
                    <SearchBox
                        value={search}
                        onChange={(value) => {
                            setSearch(value);
                            setPage(1);
                        }}
                        placeholder="Tìm kiếm payroll"
                        width={250}
                    />

                    <PayrollFilter
                        onFilter={(f) => {
                            setFilter(f);
                            setPage(1);
                        }}
                    />
                </Box>

                <Box display={"flex"} justifyContent={"flex-end"}>
                    <Button
                        variant="contained"
                        onClick={handleCalculatePayroll}
                        disabled={calculateMutation.isPending}
                    >
                        {calculateMutation.isPending
                            ? "Đang tính..."
                            : "Tính lương"}
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleApprovePayroll}
                        disabled={approveMutation.isPending}
                    >
                        {approveMutation.isPending
                            ? "Đang duyệt..."
                            : "Duyệt lương"}
                    </Button>
                </Box>
            </Box>

            {/* CONTENT */}
            {isLoading ? (
                <CircularProgress />
            ) : isError ? (
                <Typography color="error">
                    Đã có lỗi xảy ra!
                </Typography>
            ) : (
                <CommonTable
                    title="Danh sách bảng lương"
                    data={data?.data?.items ?? []}
                    columns={columns}
                />
            )}

            {/* PAGINATION */}
            <TablePagination
                page={page}
                totalPages={Math.ceil(
                    (data?.data?.total ?? 0) /
                    (data?.data?.pageSize ?? 1),
                )}
                onChange={(value) => setPage(Number(value))}
            />
            <PayrollDetailDrawer
                id={selectedPayrollId}
                open={openDetail}
                onClose={() => {
                    setOpenDetail(false);
                    setSelectedPayrollId(null);
                }}
            />
        </Box>
    );
};

export default PayrollList;