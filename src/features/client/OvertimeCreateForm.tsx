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
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import { createApi } from "../overtime/overtimeService";
import { useAuth } from "../../shared/context/AuthContext";


// ===== TYPE =====
export interface OvertimeCreateReq {
    workDate: string;
    from: string;
    to: string;
    reason: string;
    employeeId: number;
}

// ===== STYLE =====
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

// ===== VALIDATION =====
const schema = yup.object({
    workDate: yup.string().required("Ngày làm không được để trống"),
    from: yup.string().required("Giờ bắt đầu không được để trống"),
    to: yup
        .string()
        .required("Giờ kết thúc không được để trống")
        .test("is-after", "Giờ kết thúc phải > giờ bắt đầu", function (value) {
            const { from } = this.parent;
            if (!from || !value) return true;
            return value > from;
        }),
    reason: yup.string().required("Lý do không được để trống")
});

// ===== COMPONENT =====
const OvertimeCreateForm: React.FC = () => {
    const [open, setOpen] = useState(false);
    const { user } = useAuth();

    const queryClient = useQueryClient();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        reset
    } = useForm<OvertimeCreateReq>({
        defaultValues: {
            workDate: "",
            from: "",
            to: "",
            reason: ""
        },
        resolver: yupResolver(schema)
    });

    const fromTime = watch("from");

    const mutation = useMutation({
        mutationFn: createApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["overtimes"] });
            reset();
            setOpen(false);
            alert("Tạo tăng ca thành công");
        },
        onError: (err: any) => {
            alert(err?.response?.data?.Message || "Lỗi")
        }
    });

    const onSubmit = (data: OvertimeCreateReq) => {
        if (!user) {
            alert("Chưa đăng nhập");
            return;
        }

        mutation.mutate({
            ...data,
            employeeId: user.info.id
        });
    };

    return (
        <>
            <Button variant="contained" onClick={() => setOpen(true)}>
                Tạo tăng ca
            </Button>

            <Modal open={open} onClose={() => setOpen(false)}>
                <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
                    <Typography variant="h6" mb={2}>
                        Tạo đơn tăng ca
                    </Typography>

                    <Stack spacing={2}>
                        {/* DATE */}
                        <TextField
                            type="date"
                            label="Ngày làm"
                            InputLabelProps={{ shrink: true }}
                            {...register("workDate")}
                            error={!!errors.workDate}
                            helperText={errors.workDate?.message}
                            fullWidth
                        />

                        {/* FROM */}
                        <TextField
                            type="time"
                            label="Từ giờ"
                            InputLabelProps={{ shrink: true }}
                            {...register("from")}
                            error={!!errors.from}
                            helperText={errors.from?.message}
                            fullWidth
                        />

                        {/* TO */}
                        <TextField
                            type="time"
                            label="Đến giờ"
                            InputLabelProps={{ shrink: true }}
                            inputProps={{
                                min: fromTime // ✅ disable < from
                            }}
                            {...register("to")}
                            error={!!errors.to}
                            helperText={errors.to?.message}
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
                            <Button onClick={() => setOpen(false)}>Hủy</Button>
                            <Button type="submit" variant="contained">
                                Tạo
                            </Button>
                        </Box>
                    </Stack>
                </Box>
            </Modal>
        </>
    );
};

export default OvertimeCreateForm;