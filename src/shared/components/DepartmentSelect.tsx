import React from "react";
import { useQuery } from "@tanstack/react-query";
import { TextField, MenuItem, CircularProgress } from "@mui/material";
import type { ApiResponse } from "../utils/ApiResponse";
import type { DepartmentRes } from "../../features/department/department.type";
import type { PagedResult } from "../utils/PagedResult";
import { listApi } from "../../features/department/departmentService";


interface DepartmentSelectProps {
  value?: number;
  onChange: (value: number) => void;
  placeholder?: string;
}

const DepartmentSelect: React.FC<DepartmentSelectProps> = ({
  value,
  onChange,
  placeholder = "Chọn phòng ban",
}) => {
  const { data, isLoading, isError } = useQuery<ApiResponse<PagedResult<DepartmentRes>>>({
    queryKey: ["departments", "page=1&pageSize=100&search="],
    queryFn: () => listApi("page=1&pageSize=100&search="),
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
      {data.data.items.map((dept: DepartmentRes) => (
        <MenuItem key={dept.id} value={dept.id}>
          {dept.name}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default DepartmentSelect;