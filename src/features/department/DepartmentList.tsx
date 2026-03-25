import { useState } from "react";
import { useQuery } from "@tanstack/react-query"; // chỉ cần useQuery
import { listApi } from "./departmentService";
import { Box, TextField, CircularProgress, Typography } from "@mui/material";
import CommonTable from "../../shared/components/CommonTable";
import type { ApiResponse } from "../../shared/utils/ApiResponse";
import type { PagedResult } from "../../shared/utils/PagedResult";
import type { DepartmentRes } from "./department.type";

const DepartmentList = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>("");

  const paramStr = `page=${page}&search=${encodeURIComponent(search)}`;

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Tên phòng ban" },
    { key: "description", label: "Mô tả" },
  ];

  const { data, isLoading, isError } = useQuery<ApiResponse<PagedResult<DepartmentRes>>>(
    ["departments", paramStr],
    () => listApi(paramStr),
    {
      keepPreviousData: true, 
    }
  );

  const handlePageChange = (value: string) => {
    setPage(Number(value));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <Box>
      <TextField
        label="Tìm kiếm"
        value={search}
        onChange={handleSearchChange}
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
      />

      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Đã có lỗi xảy ra!</Typography>
      ) : (
        <CommonTable title="Danh sách phòng ban" data={data?.data?.items} columns={columns} />
      )}

      {/* Ví dụ phân trang đơn giản */}
      <Box mt={2}>
        <button onClick={() => handlePageChange((page - 1).toString())} disabled={page === 1}>
          Prev
        </button>
        <span style={{ margin: "0 8px" }}>Trang {page}</span>
        <button onClick={() => handlePageChange((page + 1).toString())}>Next</button>
      </Box>
    </Box>
  );
};

export default DepartmentList;