import React from "react";
import {
    Drawer,
    Box,
    Typography,
    IconButton,
    Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { useQuery } from "@tanstack/react-query";
import { getApi } from "./payrollService";
import type { PayrollDetailRes1 } from "./payroll.type";

import {
    formatCurrency,
    formatNumber,
    formatDate,
} from "../../shared/utils/formatter";
import Section from "./Section";

interface Props {
    id: number | null;
    open: boolean;
    onClose: () => void;
}

const PayrollDetailDrawer: React.FC<Props> = ({
    id,
    open,
    onClose,
}) => {
    const { data, isLoading } = useQuery({
        queryKey: ["payroll-detail", id],
        queryFn: () => getApi(id!),
        enabled: !!id && open,
        staleTime: 1000 * 60 * 5,
    });

    const payroll: PayrollDetailRes1 | undefined = data?.data;

    const renderField = (label: string, value: React.ReactNode) => (
        <Box>
            <Typography variant="caption" color="text.secondary">
                {label}
            </Typography>
            <Typography fontWeight={500}>
                {value ?? "-"}
            </Typography>
        </Box>
    );

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{ sx: { width: 420, display: "flex", flexDirection: "column" } }}
        >
            {/* HEADER */}
            <Box
                sx={{
                    p: 2,
                    borderBottom: "1px solid #eee",
                    position: "sticky",
                    top: 0,
                    bgcolor: "#fff",
                    zIndex: 1,
                }}
            >
                <Box display="flex" justifyContent="space-between">
                    <Typography fontWeight={600}>
                        Payroll Detail
                    </Typography>
                    <IconButton onClick={onClose}>
                        <CloseIcon />
                    </IconButton>
                </Box>
            </Box>

            {/* CONTENT */}
            <Box sx={{ p: 2, overflowY: "auto", flex: 1 }}>
                {isLoading ? (
                    <Typography textAlign="center">Loading...</Typography>
                ) : !payroll ? (
                    <Typography textAlign="center">
                        No payroll data
                    </Typography>
                ) : (
                    <>
                        {/* EMPLOYEE */}
                        <Box textAlign="center" mb={3}>
                            <Typography fontWeight={600} fontSize={18}>
                                {payroll.payroll.employee?.fullname}
                            </Typography>

                            <Typography variant="body2" color="text.secondary">
                                {payroll.payroll.month}/{payroll.payroll.year}
                            </Typography>
                        </Box>

                        {/* WORK */}
                        <Section title="Work">
                            {renderField("Working days", formatNumber(payroll.payroll.actualWorkingDays))}
                            {renderField("Total hours", formatNumber(payroll.payroll.totalHours))}
                            {renderField("Overtime", formatNumber(payroll.payroll.overtimeHours))}
                        </Section>

                        {/* SALARY */}
                        <Section title="Salary">
                            {renderField("Basic Salary", formatCurrency(payroll.payroll.basicSalary))}
                            {renderField("Allowance", formatCurrency(payroll.payroll.allowance))}
                            {renderField("Bonus", formatCurrency(payroll.payroll.bonus))}
                            {renderField("Deduction", formatCurrency(payroll.payroll.deduction))}
                        </Section>

                        {/* TAX */}
                        <Section title="Tax & Insurance">
                            {renderField("Tax", formatCurrency(payroll.payroll.tax))}
                            {renderField("Insurance", formatCurrency(payroll.payroll.insurance))}
                        </Section>

                        {/* TOTAL */}
                        <Section title="Total">
                            {renderField("Gross", formatCurrency(payroll.payroll.grossSalary))}
                            {renderField("Net", formatCurrency(payroll.payroll.netSalary))}
                        </Section>

                        {/* DETAILS */}
                        <Section title="Details">
                            {!payroll.payrollList?.length ? (
                                <Typography>No details</Typography>
                            ) : (
                                payroll.payrollList.map((d) => (
                                    <Box key={d.id}>
                                        <Box display="flex" justifyContent="space-between">
                                            <Typography>{d.description}</Typography>
                                            <Typography fontWeight={500}>
                                                {formatCurrency(d.amount)}
                                            </Typography>
                                        </Box>

                                        <Typography variant="caption" color="text.secondary">
                                            {d.type}
                                        </Typography>

                                        <Divider sx={{ my: 1 }} />
                                    </Box>
                                ))
                            )}
                        </Section>

                        {/* INFO */}
                        <Section title="Info">
                            {renderField("Paid Date", payroll.payroll.paidDate ? formatDate(payroll.payroll.paidDate) : "-")}
                            {renderField("Created", formatDate(payroll.payroll.createdDate))}
                        </Section>

                        {/* NOTE */}
                        <Section title="Note">
                            <Typography>{payroll.payroll.note || "-"}</Typography>
                        </Section>
                    </>
                )}
            </Box>
        </Drawer>
    );
};

export default PayrollDetailDrawer;