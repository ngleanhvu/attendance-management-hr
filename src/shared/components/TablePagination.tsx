import React from "react";
import {  Pagination, Stack } from "@mui/material";

interface TablePaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const TablePagination: React.FC<TablePaginationProps> = ({ page, totalPages, onChange }) => {
  const handleChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    onChange(value);
  };

  return (
    <Stack spacing={2} alignItems="center" mt={2}>
      <Pagination
        count={totalPages}
        page={page}
        onChange={handleChange}
        color="primary"
        variant="text"
        shape="circular"
        showFirstButton
        showLastButton
      />
    </Stack>
  );
};

export default TablePagination;