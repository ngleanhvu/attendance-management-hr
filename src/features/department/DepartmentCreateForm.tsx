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
import type { DepartmentCreateReq } from "./department.type";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createApi } from "./departmentService";
import { yupResolver } from "@hookform/resolvers/yup";

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 2,
  boxShadow: 24,
  p: 3,
};

const createSchema = yup.object({
  name: yup.string().required("Tên không được để trống"),
  description: yup.string().required("Mô tả không được để trống")
});

const DepartmentCreateForm: React.FC = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<DepartmentCreateReq>({
    defaultValues: {
      name: "",
      description: ""
    },
    resolver: yupResolver(createSchema)
  });

  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      reset();
      handleClose();
      alert('Create department successfully')
    },
    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const onSubmit = (data: DepartmentCreateReq) => {
    createMutation.mutate(data);
  };

  return (
    <div>
      <Button variant="contained" color="primary" onClick={handleOpen}>
        Tạo phòng ban mới
      </Button>

      <Modal open={open} onClose={handleClose}>
        {/* ✅ FIX: dùng onSubmit */}
        <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Typography variant="h6" mb={2}>
            Tạo mới Department
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Tên phòng ban"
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
              rows={4}
              fullWidth
            />

            <Box display="flex" justifyContent="flex-end" gap={1}>
              <Button onClick={handleClose}>Hủy</Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={createMutation.isPending}
              >
                Tạo
              </Button>
            </Box>
          </Stack>
        </Box>
      </Modal>
    </div>
  );
};

export default DepartmentCreateForm;