import React, { useEffect } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Stack
} from "@mui/material";
import * as yup from "yup";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateApi } from "./holidayService";

interface HolidayFormData {
  name: string;
  description: string;
  fromDate: string;
  toDate: string;
  totalDay: number;
  month: number;
  year: number;
}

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

const schema = yup.object({
  name: yup.string().required("Tên không được để trống"),
  description: yup.string().required("Mô tả không được để trống"),

  totalDay: yup
    .number()
    .typeError("Số ngày phải là số")
    .positive("Số ngày phải > 0")
    .required(),

  month: yup
    .number()
    .typeError("Tháng phải là số")
    .min(1, "Tháng từ 1-12")
    .max(12, "Tháng từ 1-12")
    .required(),

  year: yup
    .number()
    .typeError("Năm phải là số")
    .min(2000, "Năm không hợp lệ")
    .required(),

  fromDate: yup.string().required("Chọn ngày bắt đầu"),

  toDate: yup
    .string()
    .required("Chọn ngày kết thúc")
    .test("is-after", "Ngày kết thúc phải >= ngày bắt đầu", function (value) {
      const { fromDate } = this.parent;
      return !value || !fromDate || value >= fromDate;
    })
});

const HolidayUpdateForm = ({ id, data, open, handleClose }: any) => {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors }
  } = useForm<HolidayFormData>({
    resolver: yupResolver(schema)
  });

  const queryClient = useQueryClient();

  // 👇 watch giống create
  const fromDate = useWatch({ control, name: "fromDate" });
  const toDate = useWatch({ control, name: "toDate" });

  // ✅ format date yyyy-MM-dd
  const formatDate = (date: any) => {
    if (!date) return "";
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`;
  };

  // ✅ load data vào form
  useEffect(() => {
    if (data && open) {
      const from = formatDate(data.fromDate);
      const to = formatDate(data.toDate);

      const start = new Date(from);
      const end = new Date(to);

      const diff =
        Math.floor(
          (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
        ) + 1;

      reset({
        name: data.name,
        description: data.description,
        fromDate: from,
        toDate: to,
        totalDay: diff > 0 ? diff : 1,
        month: start.getMonth() + 1,
        year: start.getFullYear()
      });
    }
  }, [data, open, reset]);

  // ✅ auto tính totalDay (giống create)
  useEffect(() => {
    if (fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);

      if (!isNaN(start.getTime()) && !isNaN(end.getTime())) {
        const diff =
          Math.floor(
            (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
          ) + 1;

        if (diff > 0) {
          setValue("totalDay", diff);
        }
      }
    }
  }, [fromDate, toDate, setValue]);

  const updateMutation = useMutation({
    mutationFn: (payload: any) => updateApi(payload, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["holidays"] });
      handleClose();
      alert("Update holiday successfully")
    },
    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const onSubmit = (form: HolidayFormData) => {
    updateMutation.mutate(form);
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
        <Typography variant="h6" mb={2}>
          Cập nhật Holiday
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Tên ngày nghỉ"
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
            fullWidth
          />

          <TextField
            label="Mô tả"
            {...register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
            multiline
            rows={3}
            fullWidth
          />

          <TextField
            label="Từ ngày"
            type="date"
            {...register("fromDate")}
            InputLabelProps={{ shrink: true }}
            error={!!errors.fromDate}
            helperText={errors.fromDate?.message}
            fullWidth
          />

          <TextField
            label="Đến ngày"
            type="date"
            {...register("toDate")}
            InputLabelProps={{ shrink: true }}
            error={!!errors.toDate}
            helperText={errors.toDate?.message}
            fullWidth
          />

          <TextField
            label="Số ngày"
            type="number"
            {...register("totalDay", { valueAsNumber: true })}
            error={!!errors.totalDay}
            helperText={errors.totalDay?.message}
            fullWidth
          />

          <TextField
            label="Tháng"
            type="number"
            {...register("month", { valueAsNumber: true })}
            error={!!errors.month}
            helperText={errors.month?.message}
            fullWidth
          />

          <TextField
            label="Năm"
            type="number"
            {...register("year", { valueAsNumber: true })}
            error={!!errors.year}
            helperText={errors.year?.message}
            fullWidth
          />

          <Box display="flex" justifyContent="flex-end" gap={1}>
            <Button onClick={handleClose}>Hủy</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending ? "Đang cập nhật..." : "Cập nhật"}
            </Button>
          </Box>
        </Stack>
      </Box>
    </Modal>
  );
};

export default HolidayUpdateForm;