import type { LoginReq } from "./auth.type";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useLogin } from "./useLogin";
import {
  Box,
  Button,
  Paper,
  Typography,
  Stack,
  CircularProgress,
} from "@mui/material";
import AppTextField from "../../shared/components/AppTextField";
import * as yup from "yup";

const loginSchema = yup.object({
  username: yup
    .string()
    .required("Email không được để trống")
    .email("Email không hợp lệ"),
  password: yup
    .string()
    .required("Mật khẩu không được để trống")
    .min(6, "Mật khẩu tối thiểu 6 ký tự"),
});

const LoginForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<LoginReq>({
    defaultValues: {
      username: "",
      password: "",
    },
    resolver: yupResolver(loginSchema),
  });

  const loginMutation = useLogin();

  const handleLogin = async (data: LoginReq) => {
    loginMutation.mutate(data);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: (theme) => theme.palette.primary.main,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: 400,
          p: 4,
          borderRadius: 3,
          backgroundColor: "#fff",
        }}
      >
        <Stack spacing={3}>
          {/* Title */}
          <Typography variant="h5" fontWeight={600} textAlign="center">
            Đăng nhập
          </Typography>

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit(handleLogin)}>
            <Stack spacing={2}>
              <Controller
                name="username"
                control={control}
                render={({ field }) => (
                  <AppTextField
                    label="Email"
                    fullWidth
                    {...field}
                    error={!!errors.username}
                    helperText={errors.username?.message}
                  />
                )}
              />

              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <AppTextField
                    label="Mật khẩu"
                    type="password"
                    fullWidth
                    {...field}
                    error={!!errors.password}
                    helperText={errors.password?.message}
                  />
                )}
              />

              {/* Button */}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={isSubmitting || loginMutation.isPending}
                sx={{
                  mt: 1,
                  height: 45,
                  fontWeight: 600,
                }}
              >
                {loginMutation.isPending ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Đăng nhập"
                )}
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default LoginForm;