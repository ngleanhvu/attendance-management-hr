import { Box, TextField, MenuItem, Button } from "@mui/material";
import { useState } from "react";

import {
  LeaveStatus,
  LeaveStatusLabel,
  type LeaveRequestFilterReq,
} from "./leave.request.type";

import EmployeeSelect from "../../shared/components/EmployeeSelect";

interface Props {
  onFilter: (filter: LeaveRequestFilterReq) => void;
}

const LeaveRequestFilter = ({ onFilter }: Props) => {
  const [localFilter, setLocalFilter] = useState<LeaveRequestFilterReq>({});

  const handleChange = (key: keyof LeaveRequestFilterReq, value: any) => {
    setLocalFilter((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const handleSubmit = () => {
    onFilter(localFilter);
  };

  const handleReset = () => {
    setLocalFilter({});
    onFilter({});
  };

  return (
    <Box display="flex" gap={2} mb={2} flexWrap="wrap">
      {/* From Date */}
      <TextField
        label="Từ ngày"
        type="date"
        size="small"
        InputLabelProps={{ shrink: true }}
        value={localFilter.fromDate || ""}
        onChange={(e) => handleChange("fromDate", e.target.value)}
      />

      {/* To Date */}
      <TextField
        label="Đến ngày"
        type="date"
        size="small"
        InputLabelProps={{ shrink: true }}
        value={localFilter.toDate || ""}
        onChange={(e) => handleChange("toDate", e.target.value)}
      />

      {/* Status */}
      <TextField
        select
        label="Trạng thái"
        size="small"
        value={localFilter.leaveStatus || ""}
        onChange={(e) => handleChange("leaveStatus", Number(e.target.value))}
        sx={{ minWidth: 160 }}
      >
        <MenuItem value="">Tất cả</MenuItem>
        {Object.values(LeaveStatus)
          .filter((v) => typeof v === "number")
          .map((status) => (
            <MenuItem key={status} value={status}>
              {LeaveStatusLabel[status as LeaveStatus]}
            </MenuItem>
          ))}
      </TextField>

      {/* ✅ Employee Select */}
      <Box minWidth={220}>
        <EmployeeSelect
          value={localFilter.employeeId}
          onChange={(value) => handleChange("employeeId", value)}
          placeholder="Chọn nhân viên"
        />
      </Box>

      {/* Actions */}
      <Box display="flex" gap={1}>
        <Button variant="contained" onClick={handleSubmit}>
          Lọc
        </Button>
        <Button variant="outlined" onClick={handleReset}>
          Reset
        </Button>
      </Box>
    </Box>
  );
};

export default LeaveRequestFilter;
