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
import { useForm } from "react-hook-form";
import type { DepartmentCreateReq } from "./department.type";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { updateApi } from "./departmentService";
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

const updateSchema = yup.object({
  name: yup.string().required("Tên không được để trống"),
  description: yup.string().required("Mô tả không được để trống")
});

interface Props {
  id: number;
  data: DepartmentCreateReq;
  open: boolean;
  handleClose: () => void;
}

const DepartmentUpdateForm: React.FC<Props> = (props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<DepartmentCreateReq>({
    resolver: yupResolver(updateSchema)
  });
  const queryClient = useQueryClient();
  useEffect(() => {
    if (props.data) {
      reset(props.data);
    }
  }, [props.data, reset]);
  const updateMutation = useMutation({
    mutationFn: (data: DepartmentCreateReq) =>
      updateApi(data, props.id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      props.handleClose();
      alert('Update department successfully')
    },

    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const onSubmit = (data: DepartmentCreateReq) => {
    updateMutation.mutate(data);
  };

  return (
    <Modal open={props.open} onClose={props.handleClose}>
      <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
        <Typography variant="h6" mb={2}>
          Cập nhật Department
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
            <Button onClick={props.handleClose}>Hủy</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={updateMutation.isPending}
            >
              Cập nhật
            </Button>
          </Box>
        </Stack>
      </Box>
    </Modal>
  );
};

export default DepartmentUpdateForm;