import { Box, TextField, MenuItem, Button } from "@mui/material";
import { useState } from "react";
import {
  AttendanceStatus,
  type AttendanceFilterReq,
} from "./attendance.type";
import EmployeeSelect from "../../shared/components/EmployeeSelect";

interface Props {
  onFilter: (filter: AttendanceFilterReq) => void;
}

const AttendanceFilter = ({ onFilter }: Props) => {
  const [filter, setFilter] = useState<AttendanceFilterReq>({});

  const handleChange = (key: keyof AttendanceFilterReq, value: any) => {
    setFilter((prev) => ({
      ...prev,
      [key]: value === "" ? undefined : value,
    }));
  };

  return (
    <Box display="flex" gap={2} mb={2} flexWrap="wrap">
      {/* FROM DATE */}
      <TextField
        label="Từ ngày"
        type="date"
        size="small"
        InputLabelProps={{ shrink: true }}
        value={filter.fromDate || ""}
        onChange={(e) => handleChange("fromDate", e.target.value)}
      />

      {/* TO DATE */}
      <TextField
        label="Đến ngày"
        type="date"
        size="small"
        InputLabelProps={{ shrink: true }}
        value={filter.toDate || ""}
        onChange={(e) => handleChange("toDate", e.target.value)}
      />

      {/* STATUS */}
      <TextField
        select
        label="Trạng thái"
        size="small"
        value={filter.attendanceStatus ?? ""}
        onChange={(e) =>
          handleChange(
            "attendanceStatus",
            e.target.value === "" ? undefined : Number(e.target.value)
          )
        }
        sx={{ minWidth: 160 }}
      >
        <MenuItem value="">Tất cả</MenuItem>
        <MenuItem value={AttendanceStatus.PRESENT}>Present</MenuItem>
        <MenuItem value={AttendanceStatus.LATE}>Late</MenuItem>
      </TextField>

      {/* EMPLOYEE */}
      <Box minWidth={220}>
        <EmployeeSelect
          value={filter.employeeId}
          onChange={(value) => handleChange("employeeId", value)}
        />
      </Box>

      {/* ACTION */}
      <Button variant="contained" onClick={() => onFilter(filter)}>
        Lọc
      </Button>

      <Button
        variant="outlined"
        onClick={() => {
          setFilter({});
          onFilter({});
        }}
      >
        Reset
      </Button>
    </Box>
  );
};

export default AttendanceFilter;