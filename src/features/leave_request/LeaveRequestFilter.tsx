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
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import FilterListIcon from "@mui/icons-material/FilterList";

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
  const [anchorEl, setAnchorEl] =
    useState<null | HTMLElement>(null);

  const [localFilter, setLocalFilter] =
    useState<LeaveRequestFilterReq>({});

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
    key: keyof LeaveRequestFilterReq,
    value: any
  ) => {
    setLocalFilter((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  };

  const handleSubmit = () => {
    onFilter(localFilter);
    handleClose(); // đóng popup sau khi lọc
  };

  const handleReset = () => {
    setLocalFilter({});
    onFilter({});
  };

  return (
    <>
      {/* Nút Filter */}
      <Button
        variant="outlined"
        size="small"
        startIcon={<FilterListIcon />}
        onClick={handleOpen}
        sx={{ textTransform: "none" }}
      >
        Filter
      </Button>

      {/* Popup */}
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
            width: 350,
            borderRadius: 2,
          },
        }}
      >
        <Typography fontWeight={600}>
          Bộ lọc
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        <Box display="flex" flexDirection="column" gap={1.5}>
          <TextField
            label="Từ ngày"
            type="date"
            size="small"
            InputLabelProps={{ shrink: true }}
            value={localFilter.fromDate || ""}
            onChange={(e) =>
              handleChange("fromDate", e.target.value)
            }
          />

          <TextField
            label="Đến ngày"
            type="date"
            size="small"
            InputLabelProps={{ shrink: true }}
            value={localFilter.toDate || ""}
            onChange={(e) =>
              handleChange("toDate", e.target.value)
            }
          />

          <TextField
            select
            label="Trạng thái"
            size="small"
            value={localFilter.leaveStatus || ""}
            onChange={(e) =>
              handleChange(
                "leaveStatus",
                Number(e.target.value)
              )
            }
          >
            <MenuItem value="">Tất cả</MenuItem>
            {Object.values(LeaveStatus)
              .filter((v) => typeof v === "number")
              .map((status) => (
                <MenuItem key={status} value={status}>
                  {
                    LeaveStatusLabel[
                    status as LeaveStatus
                    ]
                  }
                </MenuItem>
              ))}
          </TextField>

          <EmployeeSelect
            value={localFilter.employeeId}
            onChange={(value) =>
              handleChange("employeeId", value)
            }
            placeholder="Nhân viên"
          />

          {/* Actions */}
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

export default LeaveRequestFilter;