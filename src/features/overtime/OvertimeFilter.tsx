import { Box, TextField, MenuItem, Button } from "@mui/material";
import { useState } from "react";
import { OvertimeStatus, type OvertimeFilterReq } from "./overtime.type";
import EmployeeSelect from "../../shared/components/EmployeeSelect";

// ===== ENUM =====
interface Props {
  onFilter: (filter: OvertimeFilterReq) => void;
}

const OvertimeFilter = ({ onFilter }: Props) => {
  const [filter, setFilter] = useState<OvertimeFilterReq>({});

  const handleChange = (key: keyof OvertimeFilterReq, value: any) => {
    setFilter((prev) => ({
      ...prev,
      [key]: value === "" ? undefined : value,
    }));
  };

  return (
    <Box display="flex" gap={2} mb={2} flexWrap="wrap">
      
      {/* DATE */}
      <TextField
        label="Ngày làm thêm"
        type="date"
        size="small"
        InputLabelProps={{ shrink: true }}
        value={filter.workDate || ""}
        onChange={(e) => handleChange("workDate", e.target.value)}
      />

      {/* STATUS (NEW) */}
      <TextField
        select
        label="Trạng thái"
        size="small"
        value={filter.isApproved ?? ""}
        onChange={(e) =>
          handleChange(
            "isApproved",
            e.target.value === "" ? undefined : Number(e.target.value)
          )
        }
        sx={{ minWidth: 160 }}
      >
        <MenuItem value="">Tất cả</MenuItem>
        <MenuItem value={OvertimeStatus.PENDING}>Pending</MenuItem>
        <MenuItem value={OvertimeStatus.APPROVED}>Approved</MenuItem>
        <MenuItem value={OvertimeStatus.REJECTED}>Rejected</MenuItem>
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

export default OvertimeFilter;