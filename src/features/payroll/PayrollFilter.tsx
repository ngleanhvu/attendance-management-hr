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

import type { PayrollFilterReq } from "./payroll.type";

interface Props {
    onFilter: (filter: PayrollFilterReq) => void;
}

const PayrollFilter = ({ onFilter }: Props) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [localFilter, setLocalFilter] = useState<PayrollFilterReq>({});

    const open = Boolean(anchorEl);

    const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => setAnchorEl(null);

    const handleChange = (key: keyof PayrollFilterReq, value: any) => {
        setLocalFilter((prev) => ({
            ...prev,
            [key]: value || undefined,
        }));
    };

    const handleSubmit = () => {
        onFilter(localFilter);
        handleClose();
    };

    const handleReset = () => {
        setLocalFilter({});
        onFilter({});
    };

    return (
        <>
            <Button
                variant="outlined"
                size="small"
                startIcon={<FilterListIcon />}
                onClick={handleOpen}
                sx={{ textTransform: "none" }}
            >
                Filter
            </Button>

            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                PaperProps={{ sx: { p: 2, width: 350, borderRadius: 2 } }}
            >
                <Typography fontWeight={600}>Bộ lọc lương</Typography>
                <Divider sx={{ my: 1.5 }} />

                <Box display="flex" flexDirection="column" gap={1.5}>
                    <TextField
                        label="Tháng"
                        type="number"
                        size="small"
                        value={localFilter.month || ""}
                        onChange={(e) => handleChange("month", Number(e.target.value))}
                    />

                    <TextField
                        label="Năm"
                        type="number"
                        size="small"
                        value={localFilter.year || ""}
                        onChange={(e) => handleChange("year", Number(e.target.value))}
                    />

                    <TextField
                        label="Keyword"
                        size="small"
                        value={localFilter.keyword || ""}
                        onChange={(e) => handleChange("keyword", e.target.value)}
                    />

                    <TextField
                        label="Lương từ"
                        type="number"
                        size="small"
                        value={localFilter.from || ""}
                        onChange={(e) => handleChange("from", Number(e.target.value))}
                    />

                    <TextField
                        label="Lương đến"
                        type="number"
                        size="small"
                        value={localFilter.to || ""}
                        onChange={(e) => handleChange("to", Number(e.target.value))}
                    />

                    <TextField
                        select
                        label="Trạng thái"
                        size="small"
                        value={localFilter.status || ""}
                        onChange={(e) =>
                            handleChange("status", Number(e.target.value))
                        }
                    >
                        <MenuItem value="">Tất cả</MenuItem>
                        <MenuItem value={0}>Chưa trả</MenuItem>
                        <MenuItem value={1}>Đã trả</MenuItem>
                    </TextField>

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

export default PayrollFilter;