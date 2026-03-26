import React from "react";
import { useQuery } from "@tanstack/react-query";
import { TextField, MenuItem, CircularProgress } from "@mui/material";
import type { ApiResponse } from "../utils/ApiResponse";
import type { PositionRes } from "../../features/position/position.type";
import type { PagedResult } from "../utils/PagedResult";
import { listApi } from "../../features/position/positionService";


interface PositionSelectProps {
  value?: number;
  onChange: (value: number) => void;
  placeholder?: string;
}

const PositionSelect: React.FC<PositionSelectProps> = ({
  value,
  onChange,
  placeholder = "Chọn chức vụ",
}) => {
  const { data, isLoading, isError } = useQuery<ApiResponse<PagedResult<PositionRes>>>({
    queryKey: ["positions", "page=1&pageSize=100&search="],
    queryFn: () => listApi("page=1&search=&pageSize=100"),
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
      {data.data.items.map((pos: PositionRes) => (
        <MenuItem key={pos.id} value={pos.id}>
          {pos.name}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default PositionSelect;