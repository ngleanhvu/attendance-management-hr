import { useMemo, useState } from "react";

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
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Stack,
} from "@mui/material";

import {
    listApi,
    calculateApi,
    approveApi,
    deleteApi,
} from "./payrollService";

import PayrollDetailDrawer from "./PayrollDetailDrawer";
import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import PayrollFilter from "./PayrollFilter";
import PayrollPdfDialog from "./PayrollPdfDialog";

import type {
    PayrollRes,
    PayrollFilterReq,
    PayrollCalculateReq,
} from "./payroll.type";

/**
 * Generate available payroll periods
 *
 * Rule:
 * - Current month is NOT selectable
 * - Only previous months are allowed
 *
 * Example:
 * Current date = May 2026
 * => Allowed: Jan, Feb, Mar, Apr
 */
const generatePayrollPeriods = () => {
    const now = new Date();

    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    const periods: {
        month: number;
        year: number;
    }[] = [];

    for (let month = 1; month < currentMonth; month++) {
        periods.push({
            month,
            year: currentYear,
        });
    }

    return periods.reverse();
};

const PayrollList = () => {
    // ================= STATE =================
    const queryClient = useQueryClient();

    const [page, setPage] = useState(1);

    const [search, setSearch] = useState("");

    const [filter, setFilter] =
        useState<PayrollFilterReq>({});

    const [selectedPayrollId, setSelectedPayrollId] =
        useState<number | null>(null);

    const [openDetail, setOpenDetail] =
        useState(false);

    const [openPdf, setOpenPdf] =
        useState(false);

    const [pdfPayrollId, setPdfPayrollId] =
        useState<number | null>(null);

    // ================= PAYROLL PERIOD =================
    const payrollPeriods = useMemo(
        () => generatePayrollPeriods(),
        [],
    );

    const [selectedPeriod, setSelectedPeriod] =
        useState(
            payrollPeriods[0] || {
                month: new Date().getMonth(),
                year: new Date().getFullYear(),
            },
        );

    // ================= QUERY =================
    const {
        data,
        isLoading,
        isError,
    } = useQuery({
        queryKey: [
            "payrolls",
            page,
            search,
            filter,
        ],

        queryFn: () =>
            listApi({
                page,
                search,
                ...filter,
            }),

        keepPreviousData: true,
    });

    // ================= CALCULATE MUTATION =================
    const calculateMutation = useMutation({
        mutationFn: (
            payload: PayrollCalculateReq,
        ) => calculateApi(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["payrolls"],
            });

            alert("Tính lương thành công!");
        },

        onError: (error: any) => {
            alert(
                error?.response?.data?.Message ||
                "Lỗi",
            );
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: number) => deleteApi(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["payrolls"] });
            alert('Delete payroll successfully')
        },
        onError: (error: any) => {
            alert(error?.response?.data?.Message || "Error")
        }
    });

    // ================= APPROVE MUTATION =================
    const approveMutation = useMutation({
        mutationFn: (
            payload: PayrollCalculateReq,
        ) => approveApi(payload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["payrolls"],
            });

            alert("Duyệt lương thành công!");
        },

        onError: (error: any) => {
            alert(
                error?.response?.data?.message ||
                "Có lỗi xảy ra!",
            );
        },
    });

    // ================= HANDLERS =================
    const handleCalculatePayroll = () => {
        calculateMutation.mutate({
            month: selectedPeriod.month,
            year: selectedPeriod.year,
        });
    };

    const handleApprovePayroll = () => {
        approveMutation.mutate({
            month: selectedPeriod.month,
            year: selectedPeriod.year,
        });
    };

    // ================= TABLE COLUMNS =================
    const columns = [
        {
            key: "id",
            label: "ID",
        },

        {
            key: "employee",
            label: "Nhân viên",

            render: (row: PayrollRes) =>
                row.employee?.fullname ?? "-",
        },

        {
            key: "month",
            label: "Tháng",
        },

        {
            key: "year",
            label: "Năm",
        },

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
                row.grossSalary?.toLocaleString?.(
                    "vi-VN",
                ) ?? "-",
        },

        {
            key: "netSalary",
            label: "Lương net",

            render: (row: PayrollRes) =>
                row.netSalary?.toLocaleString?.(
                    "vi-VN",
                ) ?? "-",
        },

        {
            key: "payrollStatus",
            label: "Trạng thái",

            render: (row: PayrollRes) => {
                let label = "";
                let color:
                    | "default"
                    | "warning"
                    | "info"
                    | "success" = "default";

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
                        label = "Đã thanh toán";
                        color = "success";
                        break;

                    default:
                        label = "Không xác định";
                        color = "default";
                }

                return (
                    <Chip
                        label={label}
                        color={color}
                        size="small"
                    />
                );
            },
        },

        {
            key: "paidDate",
            label: "Ngày trả",

            render: (row: PayrollRes) =>
                row.paidDate
                    ? new Date(
                        row.paidDate,
                    ).toLocaleDateString("vi-VN")
                    : "-",
        },

        {
            key: "action",
            label: "Hành động",

            render: (row: PayrollRes) => (
                <Stack
                    direction="row"
                    spacing={1}
                >
                    <Button
                        size="small"
                        variant="outlined"
                        onClick={() => {
                            setSelectedPayrollId(
                                row.id,
                            );

                            setOpenDetail(true);
                        }}
                    >
                        Chi tiết
                    </Button>

                    <Button
                        size="small"
                        variant="contained"
                        color="secondary"
                        onClick={() => {
                            setPdfPayrollId(
                                row.id,
                            );

                            setOpenPdf(true);
                        }}
                    >
                        PDF
                    </Button>

                    <Button
                        size="small"
                        variant="contained"
                        color="error"
                        onClick={() =>
                            deleteMutation.mutate(
                                row.id,
                            )
                        }
                    >
                        Xóa
                    </Button>
                </Stack>
            ),
        },
    ];

    return (
        <Box>
            {/* ================= HEADER ================= */}
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                gap={2}
                mb={3}
                flexWrap="wrap"
            >
                {/* LEFT */}
                <Box
                    display="flex"
                    alignItems="center"
                    gap={2}
                    flexWrap="wrap"
                >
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

                {/* RIGHT */}
                <Box
                    display="flex"
                    alignItems="center"
                    gap={2}
                    flexWrap="wrap"
                >
                    {/* PERIOD SELECT */}
                    <FormControl
                        size="small"
                        sx={{
                            minWidth: 180,
                        }}
                    >
                        <InputLabel>
                            Kỳ lương
                        </InputLabel>

                        <Select
                            value={`${selectedPeriod.month}-${selectedPeriod.year}`}
                            label="Kỳ lương"
                            onChange={(e) => {
                                const [
                                    month,
                                    year,
                                ] =
                                    e.target.value.split(
                                        "-",
                                    );

                                setSelectedPeriod({
                                    month:
                                        Number(
                                            month,
                                        ),

                                    year: Number(
                                        year,
                                    ),
                                });
                            }}
                        >
                            {payrollPeriods.map(
                                (item) => (
                                    <MenuItem
                                        key={`${item.month}-${item.year}`}
                                        value={`${item.month}-${item.year}`}
                                    >
                                        Tháng{" "}
                                        {
                                            item.month
                                        }
                                        /{item.year}
                                    </MenuItem>
                                ),
                            )}
                        </Select>
                    </FormControl>

                    {/* CALCULATE */}
                    <Button
                        variant="contained"
                        onClick={
                            handleCalculatePayroll
                        }
                        disabled={
                            calculateMutation.isPending
                        }
                    >
                        {calculateMutation.isPending
                            ? "Đang tính..."
                            : "Tính lương"}
                    </Button>

                    {/* APPROVE */}
                    <Button
                        variant="contained"
                        color="success"
                        onClick={
                            handleApprovePayroll
                        }
                        disabled={
                            approveMutation.isPending
                        }
                    >
                        {approveMutation.isPending
                            ? "Đang duyệt..."
                            : "Duyệt lương"}
                    </Button>
                </Box>
            </Box>

            {/* ================= CONTENT ================= */}
            {isLoading ? (
                <CircularProgress />
            ) : isError ? (
                <Typography color="error">
                    Đã có lỗi xảy ra!
                </Typography>
            ) : (
                <CommonTable
                    title="Danh sách bảng lương"
                    data={
                        data?.data?.items ?? []
                    }
                    columns={columns}
                />
            )}

            {/* ================= PAGINATION ================= */}
            <TablePagination
                page={page}
                totalPages={Math.ceil(
                    (data?.data?.total ?? 0) /
                    (data?.data?.pageSize ??
                        1),
                )}
                onChange={(value) =>
                    setPage(Number(value))
                }
            />

            {/* ================= DETAIL DRAWER ================= */}
            <PayrollDetailDrawer
                id={selectedPayrollId}
                open={openDetail}
                onClose={() => {
                    setOpenDetail(false);

                    setSelectedPayrollId(null);
                }}
            />

            {/* ================= PDF DIALOG ================= */}
            <PayrollPdfDialog
                payrollId={pdfPayrollId}
                open={openPdf}
                onClose={() => {
                    setOpenPdf(false);

                    setPdfPayrollId(null);
                }}
            />
        </Box>
    );
};

export default PayrollList;