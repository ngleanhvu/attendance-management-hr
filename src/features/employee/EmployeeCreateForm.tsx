import { useState } from "react";
import {
  Modal,
  Button,
  TextField,
  Avatar,
  Box,
  Typography,
  MenuItem,
} from "@mui/material";
import * as yup from "yup";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { EmployeeCreateReq } from "./employee.type";
import DepartmentSelect from "../../shared/components/DepartmentSelect";
import PositionSelect from "../../shared/components/PositionSelect";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createApi } from "./employeeService";

const schema = yup.object({
  fullname: yup.string().required("Không được để trống"),
  gender: yup.boolean().required(),
  email: yup.string().required().email("Email không hợp lệ"),
  dateOfBirth: yup
    .string()
    .required()
    .test("age", "Phải >= 18 tuổi", (value) => {
      if (!value) return false;
      return new Date().getFullYear() - new Date(value).getFullYear() >= 18;
    }),
  identityNumber: yup
    .string()
    .required()
    .matches(/^\d{9,12}$/, "CCCD phải 9-12 số"),
  address: yup.string().required(),
  phone: yup
    .string()
    .required()
    .matches(/^(0|\+84)[0-9]{9}$/, "SĐT không hợp lệ"),
  hiredDate: yup.string().required(),
  departmentId: yup.number().typeError("Chọn phòng ban").required(),
  positionId: yup.number().typeError("Chọn chức vụ").required(),
});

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

const EmployeeCreateForm = () => {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<EmployeeCreateReq>({
    resolver: yupResolver(schema),
    defaultValues: {
      gender: true,
      departmentId: undefined,
      positionId: undefined,
    },
  });

  const handleClose = () => {
    setOpen(false);
    reset();
    setPreview("");
  };

  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      reset();
      handleClose();
      alert('Create employee successfully')
    },
    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const onSubmit = (data: EmployeeCreateReq) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === "thumbnail" && value) {
        formData.append("thumbnail", value);
      } else {
        formData.append(key, String(value));
      }
    });
    createMutation.mutateAsync(formData)
  };

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Tạo nhân viên
      </Button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Typography variant="h6" mb={2}>
            Tạo nhân viên
          </Typography>

          <div style={{ overflow: "hidden" }}>
            {/* Cột trái */}
            <div style={columnStyle}>
              <TextField
                label="Họ tên"
                fullWidth
                margin="normal"
                {...register("fullname")}
                error={!!errors.fullname}
                helperText={errors.fullname?.message}
              />

              <TextField
                type="date"
                label="Ngày sinh"
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                {...register("dateOfBirth")}
                error={!!errors.dateOfBirth}
                helperText={errors.dateOfBirth?.message}
              />

              <TextField
                label="SĐT"
                fullWidth
                margin="normal"
                {...register("phone")}
                error={!!errors.phone}
                helperText={errors.phone?.message}
              />

              <TextField
                type="date"
                label="Ngày vào làm"
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                {...register("hiredDate")}
                error={!!errors.hiredDate}
                helperText={errors.hiredDate?.message}
              />

              <Controller
                name="departmentId"
                control={control}
                render={({ field }) => (
                  <DepartmentSelect value={field.value} onChange={field.onChange} />
                )}
              />
            </div>

            {/* Cột phải */}
            <div style={{ ...columnStyle, marginRight: 0 }}>
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <TextField
                    select
                    label="Giới tính"
                    fullWidth
                    margin="normal"
                    value={field.value ? "true" : "false"}
                    onChange={(e) => field.onChange(e.target.value === "true")}
                  >
                    <MenuItem value="true">Nam</MenuItem>
                    <MenuItem value="false">Nữ</MenuItem>
                  </TextField>
                )}
              />

              <TextField
                label="Email"
                fullWidth
                margin="normal"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
              />

              <TextField
                label="CCCD"
                fullWidth
                margin="normal"
                {...register("identityNumber")}
                error={!!errors.identityNumber}
                helperText={errors.identityNumber?.message}
              />

              <TextField
                label="Địa chỉ"
                fullWidth
                margin="normal"
                {...register("address")}
                error={!!errors.address}
                helperText={errors.address?.message}
              />

              <Controller
                name="positionId"
                control={control}
                render={({ field }) => (
                  <PositionSelect value={field.value} onChange={field.onChange} />
                )}
              />
            </div>
          </div>

          {/* Upload ảnh */}
          <Button
            variant="outlined"
            component="label"
            fullWidth
            sx={{ mt: 2 }}
          >
            Upload ảnh
            <input
              hidden
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setValue("thumbnail", file);
                  setPreview(URL.createObjectURL(file));
                }
              }}
            />
          </Button>

          {preview && (
            <Box display="flex" justifyContent="center" mt={2}>
              <Avatar src={preview} sx={{ width: 80, height: 80 }} />
            </Box>
          )}

          <Box display="flex" justifyContent="flex-end" gap={1} mt={3}>
            <Button onClick={handleClose}>Hủy</Button>
            <Button type="submit" variant="contained">
              Tạo
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default EmployeeCreateForm;