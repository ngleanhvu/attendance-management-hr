import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Drawer,
  Box,
  Typography,
  Avatar,
  Divider,
  IconButton,
  Chip,
  Skeleton,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { getApi } from "./employeeService";
import type { EmployeeDetailRes } from "./employee.type";

interface EmployeeDetailDrawerProps {
  employeeId: number | null;
  open: boolean;
  onClose: () => void;
}

const EmployeeDetailDrawer: React.FC<EmployeeDetailDrawerProps> = ({
  employeeId,
  open,
  onClose,
}) => {
  const { data: res, isLoading, error } = useQuery({
    queryKey: ["employeeDetail", employeeId],
    queryFn: () => getApi(employeeId!),
    enabled: !!employeeId && open,
  });

  const employee: EmployeeDetailRes | undefined = res?.data;

  const renderField = (label: string, value: React.ReactNode) => (
    <Box>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" fontWeight={500}>
        {value || "-"}
      </Typography>
    </Box>
  );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 420,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* HEADER (sticky) */}
      <Box
        sx={{
          p: 2,
          borderBottom: "1px solid #eee",
          position: "sticky",
          top: 0,
          bgcolor: "#fff",
          zIndex: 1,
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography fontWeight={600}>
            Employee Profile
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>

      {/* CONTENT */}
      <Box sx={{ p: 2, overflowY: "auto", flex: 1 }}>
        {/* Loading */}
        {isLoading && (
          <Stack spacing={2}>
            <Skeleton variant="circular" width={80} height={80} />
            <Skeleton width="60%" height={24} />
            <Skeleton width="40%" height={20} />
          </Stack>
        )}

        {/* Error */}
        {error && (
          <Typography color="error">
            Error loading employee
          </Typography>
        )}

        {/* DATA */}
        {employee && (
          <>
            {/* PROFILE */}
            <Box
              sx={{
                textAlign: "center",
                mb: 3,
              }}
            >
              <Avatar
                src={employee.thumbnail}
                alt={employee.fullname}
                sx={{
                  width: 90,
                  height: 90,
                  mx: "auto",
                  mb: 1,
                  boxShadow: 2,
                }}
              />

              <Typography fontWeight={600}>
                {employee.fullname}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {employee.email}
              </Typography>

              <Chip
                label={employee.userStatus}
                color={
                  employee.userStatus === "ACTIVE"
                    ? "success"
                    : "default"
                }
                size="small"
                sx={{ mt: 1 }}
              />
            </Box>

            {/* WORK */}
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: "#fafafa",
                mb: 2,
              }}
            >
              <Typography fontWeight={600} mb={1}>
                Work Information
              </Typography>

              <Stack spacing={1.5}>
                {renderField("Employee Code", employee.code)}
                {renderField("Hire Date", employee.hireDate)}
                {renderField(
                  "Department",
                  <Chip
                    label={employee.department?.name}
                    size="small"
                  />
                )}
                {renderField(
                  "Position",
                  <Chip
                    label={employee.position?.name}
                    size="small"
                  />
                )}
              </Stack>
            </Box>

            {/* PERSONAL */}
            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: "#fafafa",
              }}
            >
              <Typography fontWeight={600} mb={1}>
                Personal Information
              </Typography>

              <Stack spacing={1.5}>
                {renderField(
                  "Gender",
                  employee.gender ? "Male" : "Female"
                )}
                {renderField(
                  "Date of Birth",
                  employee.dateOfBirth
                )}
                {renderField(
                  "Identity Number",
                  employee.identityNumber
                )}
                {renderField("Phone", employee.phone)}
                {renderField("Address", employee.address)}
              </Stack>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
};

export default EmployeeDetailDrawer;