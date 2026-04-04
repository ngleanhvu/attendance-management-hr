import React from "react";
import { useQuery } from "@tanstack/react-query";
import { TextField, MenuItem, CircularProgress } from "@mui/material";
import type { ApiResponse } from "../utils/ApiResponse";
import type { PagedResult } from "../utils/PagedResult";
import { listApi } from "../../features/employee/employeeService";
import type { EmployeeRes } from "../../features/employee/employee.type";


interface EmployeeSelectProps {
  value?: number;
  onChange: (value: number) => void;
  placeholder?: string;
}

const EmployeeSelect: React.FC<EmployeeSelectProps> = ({
  value,
  onChange,
  placeholder = "Chọn nhân viên",
}) => {
  const { data, isLoading, isError } = useQuery<ApiResponse<PagedResult<EmployeeRes>>>({
    queryKey: ["employees", "page=1&pageSize=1000&search="],
    queryFn: () => listApi("page=1&pageSize=1000&search="),
  });

  if (isLoading) return <CircularProgress size={24} />;
  if (isError || !data?.data?.items) return null;

  return (
    <TextField
      select
      fullWidth
      label={placeholder}
      value={value || ""}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      {data.data.items.map((dept: EmployeeRes) => (
        <MenuItem key={dept.id} value={dept.id}>
          {dept.fullname}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default EmployeeSelect;