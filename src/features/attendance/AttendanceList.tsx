import { useState } from "react";
import {
  Box,
  CircularProgress,
  Typography,
  Chip,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";

import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";

import AttendanceFilter from "./AttendanceFilter";
import { listApi } from "./attendanceService";
import {
  AttendanceStatus,
  type AttendanceRes,
  type AttendanceFilterReq,
} from "./attendance.type";

const AttendanceList = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<AttendanceFilterReq>({});

  // ===== QUERY =====
  const { data, isLoading, isError } = useQuery({
    queryKey: ["attendances", page, search, filter],
    queryFn: () =>
      listApi(`page=${page}&search=${search}`, filter),
  });

  // ===== STATUS UI =====
  const renderStatus = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.PRESENT:
        return <Chip label="Present" color="success" size="small" />;
      case AttendanceStatus.LATE:
        return <Chip label="Late" color="warning" size="small" />;
      default:
        return <Chip label="Unknown" size="small" />;
    }
  };

  // ===== TABLE =====
  const columns = [
    { key: "id", label: "ID" },
    {
      key: "employee",
      label: "Nhân viên",
      render: (row: AttendanceRes) => row.employee?.fullname,
    },
    {
      key: "workDate",
      label: "Ngày",
      render: (row: AttendanceRes) =>
        new Date(row.workDate).toLocaleDateString(),
    },
    {
      key: "checkIn",
      label: "Check In",
      render: (row: AttendanceRes) =>
        row.checkIn
          ? new Date(row.checkIn).toLocaleTimeString()
          : "-",
    },
    {
      key: "checkOut",
      label: "Check Out",
      render: (row: AttendanceRes) =>
        row.checkOut
          ? new Date(row.checkOut).toLocaleTimeString()
          : "-",
    },
    {
      key: "status",
      label: "Trạng thái",
      render: (row: AttendanceRes) =>
        renderStatus(row.attendanceStatus as AttendanceStatus),
    },
  ];

  return (
    <Box>
      {/* SEARCH + FILTER */}
      <Box display="flex" justifyContent="space-between" mb={2}>
        <SearchBox
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Tìm attendance"
        />

        <AttendanceFilter
          onFilter={(f) => {
            setFilter(f);
            setPage(1);
          }}
        />
      </Box>

      {/* CONTENT */}
      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Lỗi!</Typography>
      ) : (
        <CommonTable
          title="Danh sách chấm công"
          data={data?.data?.items || []}
          columns={columns}
        />
      )}

      {/* PAGINATION */}
      <TablePagination
        page={page}
        totalPages={Math.ceil(
          (data?.data?.total || 0) / (data?.data?.pageSize || 1)
        )}
        onChange={(v) => setPage(Number(v))}
      />
    </Box>
  );
};

export default AttendanceList;