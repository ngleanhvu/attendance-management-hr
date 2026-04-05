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
import type { PositionCreateReq } from "./position.type";
import { createApi } from "./positionService";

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

const PositionCreateForm: React.FC = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<PositionCreateReq>({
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
      queryClient.invalidateQueries({ queryKey: ["positions"] });
      reset();
      handleClose();
      alert(`Create new position successfully`)
    },
    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const onSubmit = (data: PositionCreateReq) => {
    createMutation.mutate(data);
  };

  return (
    <div>
      <Button variant="contained" color="primary" onClick={handleOpen}>
        Tạo chức vụ mới
      </Button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
          <Typography variant="h6" mb={2}>
            Tạo mới Department
          </Typography>

          <Stack spacing={2}>
            <TextField
              label="Tên chức vụ"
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

export default PositionCreateForm;