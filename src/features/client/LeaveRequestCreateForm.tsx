import React, { useState } from "react";
import {
    Modal,
    Box,
    Typography,
    TextField,
    Button,
    Stack
} from "@mui/material";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import { useAuth } from "../../shared/context/AuthContext";
import { createApi } from "../leave_request/leaveRequestService";
// ================= TYPE =================
export interface LeaveRequestCreateReq {
    fromDate: string;
    toDate: string;
    reason: string;
    employeeId: number;
}

// ================= STYLE =================
const style = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 420,
    bgcolor: "background.paper",
    borderRadius: 2,
    boxShadow: 24,
    p: 3,
};

// ================= VALIDATION =================
const schema = yup.object({
    fromDate: yup.string().required("Từ ngày không được để trống"),
    toDate: yup
        .string()
        .required("Đến ngày không được để trống")
        .test("is-after", "Đến ngày phải >= Từ ngày", function (value) {
            const { fromDate } = this.parent;
            if (!fromDate || !value) return true;
            return new Date(value) >= new Date(fromDate);
        }),
    reason: yup.string().required("Lý do không được để trống"),
});

// ================= COMPONENT =================
const LeaveRequestCreateForm: React.FC = () => {
    const [open, setOpen] = useState(false);
    const { user } = useAuth();

    console.log("Employee id", user?.info.id)

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        reset
    } = useForm<LeaveRequestCreateReq>({
        defaultValues: {
            fromDate: "",
            toDate: "",
            reason: "",
        },
        resolver: yupResolver(schema)
    });

    const fromDate = watch("fromDate");


    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: createApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["leaveRequests"] });
            reset();
            handleClose();
            alert("Tạo đơn nghỉ phép thành công");
        },
        onError: (error: any) => {
            alert(error?.response?.data?.Message || "Lỗi")
        }
    });

    // 👉 Convert datetime
    const toDateTimeString = (date: string) => {
        return date ? `${date}T00:00:00` : "";
    };

    const onSubmit = (data: LeaveRequestCreateReq) => {
        if (!user) {
            alert("Chưa đăng nhập");
            return;
        }

        mutation.mutate({
            ...data,
            fromDate: toDateTimeString(data.fromDate),
            toDate: toDateTimeString(data.toDate),
            employeeId: user.info.id
        });
    };

    return (
        <div>
            <Button variant="contained" onClick={handleOpen}>
                Tạo đơn nghỉ phép
            </Button>

            <Modal open={open} onClose={handleClose}>
                <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
                    <Typography variant="h6" mb={2}>
                        Tạo đơn nghỉ phép
                    </Typography>

                    <Stack spacing={2}>
                        {/* FROM DATE */}
                        <TextField
                            type="date"
                            label="Từ ngày"
                            InputLabelProps={{ shrink: true }}
                            {...register("fromDate")}
                            error={!!errors.fromDate}
                            helperText={errors.fromDate?.message}
                            fullWidth
                        />

                        {/* TO DATE (disable < fromDate) */}
                        <TextField
                            type="date"
                            label="Đến ngày"
                            InputLabelProps={{ shrink: true }}
                            inputProps={{
                                min: fromDate || undefined // ✅ key chỗ này
                            }}
                            {...register("toDate")}
                            error={!!errors.toDate}
                            helperText={errors.toDate?.message}
                            fullWidth
                        />

                        {/* REASON */}
                        <TextField
                            label="Lý do"
                            multiline
                            rows={3}
                            {...register("reason")}
                            error={!!errors.reason}
                            helperText={errors.reason?.message}
                            fullWidth
                        />

                        {/* ACTION */}
                        <Box display="flex" justifyContent="flex-end" gap={1}>
                            <Button onClick={handleClose}>Hủy</Button>
                            <Button type="submit" variant="contained" disabled={mutation.isPending}>
                                Tạo
                            </Button>
                        </Box>
                    </Stack>
                </Box>
            </Modal>
        </div>
    );
};

export default LeaveRequestCreateForm;