import {
  Box,
  TextField,
  MenuItem,
  Button,
  Popover,
  Typography,
  Divider,
} from "@mui/material";
import { useState } from "react";
import FilterListIcon from "@mui/icons-material/FilterList";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

import {
  AttendanceStatus,
  type AttendanceFilterReq,
} from "./attendance.type";

import EmployeeSelect from "../../shared/components/EmployeeSelect";

interface Props {
  onFilter: (filter: AttendanceFilterReq) => void;
}

const AttendanceFilter = ({ onFilter }: Props) => {
  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null);

  const [filter, setFilter] =
    useState<AttendanceFilterReq>({});

  const open = Boolean(anchorEl);

  const handleOpen = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChange = (
    key: keyof AttendanceFilterReq,
    value: any
  ) => {
    setFilter((prev) => ({
      ...prev,
      [key]: value === "" ? undefined : value,
    }));
  };

  const handleSubmit = () => {
    onFilter(filter);
    handleClose();
  };

  const handleReset = () => {
    setFilter({});
    onFilter({});
  };

  return (
    <>
      {/* BUTTON */}
      <Button
        variant="outlined"
        size="small"
        startIcon={<FilterListIcon />}
        onClick={handleOpen}
        sx={{ textTransform: "none" }}
      >
        Filter
      </Button>

      {/* POPOVER */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        PaperProps={{
          sx: {
            p: 2,
            width: 320,
            borderRadius: 2,
          },
        }}
      >
        <Typography fontWeight={600}>
          Bộ lọc chấm công
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        <Box display="flex" flexDirection="column" gap={1.5}>
          {/* FROM DATE */}
          <TextField
            label="Từ ngày"
            type="date"
            size="small"
            InputLabelProps={{ shrink: true }}
            value={filter.fromDate || ""}
            onChange={(e) =>
              handleChange("fromDate", e.target.value)
            }
          />

          {/* TO DATE */}
          <TextField
            label="Đến ngày"
            type="date"
            size="small"
            InputLabelProps={{ shrink: true }}
            value={filter.toDate || ""}
            onChange={(e) =>
              handleChange("toDate", e.target.value)
            }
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
                e.target.value === ""
                  ? undefined
                  : Number(e.target.value)
              )
            }
          >
            <MenuItem value="">Tất cả</MenuItem>
            <MenuItem value={AttendanceStatus.PRESENT}>
              Present
            </MenuItem>
            <MenuItem value={AttendanceStatus.LATE}>
              Late
            </MenuItem>
          </TextField>

          {/* EMPLOYEE */}
          <EmployeeSelect
            value={filter.employeeId}
            onChange={(value) =>
              handleChange("employeeId", value)
            }
          />

          {/* ACTION */}
          <Box display="flex" gap={1} mt={1}>
            <Button
              fullWidth
              variant="contained"
              size="small"
              startIcon={<SearchIcon />}
              onClick={handleSubmit}
              sx={{ textTransform: "none" }}
            >
              Lọc
            </Button>

            <Button
              fullWidth
              variant="text"
              size="small"
              startIcon={<RestartAltIcon />}
              onClick={handleReset}
              sx={{ textTransform: "none" }}
            >
              Reset
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
};

export default AttendanceFilter;