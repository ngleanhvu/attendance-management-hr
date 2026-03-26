import React from "react";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  size?: "small" | "medium";
  width?: number | string; // thêm prop để tùy chỉnh chiều rộng
}

const SearchBox: React.FC<SearchBoxProps> = ({
  value,
  onChange,
  placeholder = "Tìm kiếm...",
  size = "small",
  width = 200, // mặc định 200px
}) => {
  return (
    <TextField
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      variant="outlined"
      size={size}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" />
          </InputAdornment>
        ),
      }}
      sx={{
        width,       // chiều rộng tùy chỉnh
        mb: 1,
        "& .MuiInputBase-root": {
          height: 32,
          fontSize: 13,
        },
        "& .MuiOutlinedInput-notchedOutline": {
          borderRadius: 1,
        },
      }}
    />
  );
};

export default SearchBox;