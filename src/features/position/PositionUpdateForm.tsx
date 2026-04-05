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
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { yupResolver } from "@hookform/resolvers/yup";
import type { PositionCreateReq } from "./position.type";
import { updateApi } from "./positionService";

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
  data: PositionCreateReq;
  open: boolean;
  handleClose: () => void;
}

const PositionUpdateForm: React.FC<Props> = (props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<PositionCreateReq>({
    resolver: yupResolver(updateSchema)
  });
  const queryClient = useQueryClient();
  useEffect(() => {
    if (props.data) {
      reset(props.data);
    }
  }, [props.data, reset]);
  const updateMutation = useMutation({
    mutationFn: (data: PositionCreateReq) =>
      updateApi(props.id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["positions"] });
      props.handleClose();
      alert('Update position successfully')
    },

    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const onSubmit = (data: PositionCreateReq) => {
    updateMutation.mutate(data);
  };

  return (
    <Modal open={props.open} onClose={props.handleClose}>
      <Box sx={style} component="form" onSubmit={handleSubmit(onSubmit)}>
        <Typography variant="h6" mb={2}>
          Cập nhật Position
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

export default PositionUpdateForm;