import { useState } from "react";
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import * as yup from "yup";
import { useForm, Controller } from "react-hook-form";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";

import {
  ContractTypeOptions,
  type ContractCreateReq,
} from "./contract.type";
import EmployeeSelect from "../../shared/components/EmployeeSelect";
import { createApi } from "./contractService";

// ===== CSS GIỮ NGUYÊN =====
const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 700,
  maxHeight: "90vh",
  overflowY: "auto",
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 3,
};

const columnStyle = {
  float: "left" as const,
  width: "48%",
  marginRight: "4%",
};

// ===== VALIDATION =====
const schema = yup.object({
  contractNumber: yup.string().required("Không được để trống"),

  contractType: yup
    .number()
    .typeError("Vui lòng chọn loại hợp đồng")
    .required("Không được để trống"),
  startDate: yup.string().required("Không được để trống"),

  endDate: yup
    .string()
    .nullable()
    .test("endDate", "Ngày kết thúc phải >= ngày bắt đầu", function (value) {
      const { startDate } = this.parent;
      if (!value || !startDate) return true;
      return new Date(value) >= new Date(startDate);
    }),

  signedDate: yup.string().required("Không được để trống"),

  baseSalary: yup
    .number()
    .typeError("Phải là số")
    .positive("Phải > 0")
    .required("Không được để trống"),

  tax: yup.number().typeError("Phải là số").min(0, ">= 0"),

  allowanceLunchBreak: yup.number().typeError("Phải là số").min(0),

  allowancePark: yup.number().typeError("Phải là số").min(0),

  overTimeRate: yup.number().typeError("Phải là số").min(0),

  employeeId: yup
    .number()
    .typeError("Vui lòng chọn nhân viên")
    .required("Không được để trống"),

  description: yup.string().nullable(),
});

const ContractCreateForm = () => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContractCreateReq>({
    resolver: yupResolver(schema),
    defaultValues: {
      contractNumber: "",
      contractType: undefined,
      startDate: "",
      endDate: "",
      signedDate: "",
      baseSalary: 0,
      tax: 0,
      totalLeavingsPerMonth: 3,
      allowanceLunchBreak: 0,
      allowancePark: 0,
      overTimeRate: 0,
      workingPerMonth: 20,
      employeeId: undefined,
      description: "",
    },
  });

  const handleClose = () => {
    setOpen(false);
    reset();
  };

  const mutation = useMutation({
    mutationFn: createApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contracts"] });
      handleClose();
      alert('Tạo mới hợp đồng thành công')
    },
    onError: (error: any) => {
      alert(error?.response?.data?.Message || "Lỗi")
    }
  });

  const onSubmit = (data: ContractCreateReq) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Tạo hợp đồng
      </Button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Typography variant="h6" mb={2}>
            Tạo hợp đồng
          </Typography>

          <div style={{ overflow: "hidden" }}>
            {/* LEFT */}
            <div style={columnStyle}>
              <TextField
                label="Số hợp đồng"
                fullWidth
                margin="normal"
                {...register("contractNumber")}
                error={!!errors.contractNumber}
                helperText={errors.contractNumber?.message}
              />

              <TextField
                select
                label="Loại hợp đồng"
                fullWidth
                margin="normal"
                {...register("contractType")}
                error={!!errors.contractType}
                helperText={errors.contractType?.message}
              >
                {ContractTypeOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                type="date"
                label="Ngày bắt đầu"
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                {...register("startDate")}
                error={!!errors.startDate}
                helperText={errors.startDate?.message}
              />

              <TextField
                type="date"
                label="Ngày kết thúc"
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                {...register("endDate")}
                error={!!errors.endDate}
                helperText={errors.endDate?.message}
              />

              <TextField
                type="date"
                label="Ngày ký"
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                {...register("signedDate")}
                error={!!errors.signedDate}
                helperText={errors.signedDate?.message}
              />

              <TextField
                type="number"
                label="Lương cơ bản"
                fullWidth
                margin="normal"
                {...register("baseSalary")}
                error={!!errors.baseSalary}
                helperText={errors.baseSalary?.message}
              />
            </div>

            {/* RIGHT */}
            <div style={{ ...columnStyle, marginRight: 0 }}>
              <TextField
                type="number"
                label="Tax"
                fullWidth
                margin="normal"
                inputProps={{ step: "0.01", min: 0 }}
                {...register("tax", { valueAsNumber: true })}
                error={!!errors.tax}
                helperText={errors.tax?.message}
              />

              <TextField
                type="number"
                label="Trợ cấp ăn trưa"
                fullWidth
                margin="normal"
                {...register("allowanceLunchBreak")}
                error={!!errors.allowanceLunchBreak}
                helperText={errors.allowanceLunchBreak?.message}
              />

              <TextField
                type="number"
                label="Trợ cấp gửi xe"
                fullWidth
                margin="normal"
                {...register("allowancePark")}
                error={!!errors.allowancePark}
                helperText={errors.allowancePark?.message}
              />

              <TextField
                type="number"
                label="Hệ số làm thêm giờ"
                fullWidth
                margin="normal"
                inputProps={{ step: "0.01", min: 0 }}
                {...register("overTimeRate", { valueAsNumber: true })}
                error={!!errors.overTimeRate}
                helperText={errors.overTimeRate?.message}
              />

              {/* 🔥 EMPLOYEE SELECT */}
              <Controller
                name="employeeId"
                control={control}
                render={({ field }) => (
                  <>
                    <EmployeeSelect
                      value={field.value}
                      onChange={field.onChange}
                    />
                    {errors.employeeId && (
                      <Typography color="error" variant="caption">
                        {errors.employeeId.message}
                      </Typography>
                    )}
                  </>
                )}
              />

              <TextField
                label="Mô tả"
                fullWidth
                margin="normal"
                multiline
                rows={3}
                {...register("description")}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            </div>
          </div>

          <Box display="flex" justifyContent="flex-end" gap={1} mt={3}>
            <Button onClick={handleClose}>Hủy</Button>
            <Button type="submit" variant="contained" disabled={mutation.isPending}>
              Tạo
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default ContractCreateForm;