import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Drawer,
  Box,
  Typography,
  Avatar,
  CircularProgress,
  Divider,
  IconButton,
  Chip,
  Skeleton,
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
  const sectionTitleStyle = { fontWeight: "bold", fontSize: 12, color: "gray", mb: 1, mt: 2 };

  const renderField = (label: string, value: React.ReactNode) => (
    <Box display="flex" justifyContent="space-between" mb={1}>
      <Typography variant="body2" fontWeight="bold" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2">{value}</Typography>
    </Box>
  );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: 400, p: 3, overflowY: "auto", bgcolor: "#fff" } }}
    >
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h6" fontWeight="bold">
          EMPLOYEE PROFILE
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Loading */}
      {isLoading && (
        <Box>
          <Skeleton variant="circular" width={80} height={80} sx={{ mb: 2 }} />
          <Skeleton width="60%" height={28} sx={{ mb: 1 }} />
          <Skeleton width="40%" height={20} sx={{ mb: 1 }} />
          <Skeleton width="80%" height={20} />
        </Box>
      )}

      {/* Error / No Data */}
      {error && <Typography color="error">Error loading employee</Typography>}
      {!employee && !isLoading && <Typography>No employee data</Typography>}

      {/* Employee Info */}
      {employee && (
        <Box>
          {/* Avatar + Name + Email + Status */}
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            <Avatar
              src={employee.thumbnail}
              alt={employee.fullname}
              sx={{ width: 80, height: 80, mr: 2 }}
            />
            <Box>
              <Typography variant="h6" fontWeight="bold">
                {employee.fullname}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {employee.email}
              </Typography>
              <Chip
                label={employee.userStatus}
                color={employee.userStatus === "ACTIVE" ? "success" : "default"}
                size="small"
                sx={{ mt: 1 }}
              />
            </Box>
          </Box>

          {/* Work Section */}
          <Typography sx={sectionTitleStyle}>WORK</Typography>
          <Box>
            {renderField("Employee Code", employee.code)}
            {renderField("Hire Date", employee.hireDate)}
            {renderField(
              "Department",
              <Chip label={employee.department?.name} size="small" />
            )}
            {renderField(
              "Position",
              <Chip label={employee.position?.name} size="small" />
            )}
          </Box>

          {/* Personal Section */}
          <Typography sx={sectionTitleStyle}>PERSONAL</Typography>
          <Box>
            {renderField("Gender", employee.gender ? "Male" : "Female")}
            {renderField("Date of Birth", employee.dateOfBirth)}
            {renderField("Identity Number", employee.identityNumber)}
            {renderField("Phone", employee.phone)}
            {renderField("Address", employee.address)}
          </Box>
        </Box>
      )}
    </Drawer>
  );
};

export default EmployeeDetailDrawer;