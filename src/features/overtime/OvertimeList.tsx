import { useState } from "react";
import { Box, CircularProgress, Typography, Chip, Button } from "@mui/material";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";

import OvertimeFilter from "./OvertimeFilter";
import { deleteApi, listApi, updateStatusApi } from "./overtimeService";
import { OvertimeStatus, type OvertimeRes } from "./overtime.type";
import ConfirmDeleteModal from "../../shared/components/ConfrimDeleteModal";

// ===== ENUM ====

const OvertimeList = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState({});
  const [selectedDelete, setSelectedDelete] = useState<OvertimeRes | null>(null);
  const [openDelete, setOpenDelete] = useState(false);

  const queryClient = useQueryClient();

  // ===== QUERY =====
  const { data, isLoading, isError } = useQuery({
    queryKey: ["overtimes", page, search, filter],
    queryFn: () => listApi({ page, search }, filter),
  });

  // ===== MUTATION =====
  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: number }) =>
      updateStatusApi(id, status),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["overtimes"] });
      alert("Cập nhật trạng thái thành công");
    },
    onError: (error: any) => {
      alert(error?.response?.data?.Message || "Lỗi");
    }
  });

  // ===== ACTION =====
  const handleApprove = (row: OvertimeRes) => {
    mutation.mutate({
      id: row.id,
      status: OvertimeStatus.APPROVED,
    },
    );
  };

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["overtimes"] });
      setOpenDelete(false);
      setSelectedDelete(null);
      alert("Xóa thành công");
    },
    onError: (error: any) => {
      alert(error?.response?.data?.Message || "Lỗi");
    },
  });

  const handleDelete = (row: OvertimeRes) => {
    setSelectedDelete(row);
    setOpenDelete(true);
  }

  const handleConfirmDelete = () => {
    if (!selectedDelete) return;

    // Gọi API xóa
    deleteMutation.mutate(selectedDelete.id);
  }

  const handleReject = (row: OvertimeRes) => {
    mutation.mutate({
      id: row.id,
      status: OvertimeStatus.REJECTED,
    });
  };

  // ===== STATUS UI =====
  const renderStatus = (status: OvertimeStatus) => {
    switch (status) {
      case OvertimeStatus.APPROVED:
        return <Chip label="Approved" color="success" size="small" />;
      case OvertimeStatus.REJECTED:
        return <Chip label="Rejected" color="error" size="small" />;
      default:
        return <Chip label="Pending" color="warning" size="small" />;
    }
  };

  // ===== TABLE =====
  const columns = [
    { key: "id", label: "ID" },
    {
      key: "employee",
      label: "Nhân viên",
      render: (row: OvertimeRes) => row.employee?.fullname,
    },
    {
      key: "workDate",
      label: "Ngày",
      render: (row: OvertimeRes) => new Date(row.workDate).toLocaleDateString(),
    },
    {
      key: "time",
      label: "Thời gian",
      render: (row: OvertimeRes) => `${row.from} - ${row.to}`,
    },
    { key: "reason", label: "Lý do" },
    {
      key: "status",
      label: "Trạng thái",
      render: (row: OvertimeRes) => renderStatus(row.isApproved),
    },
    {
      key: "action",
      label: "Hành động",
      render: (row: OvertimeRes) => {
        // chỉ thao tác khi pending
        if (row.isApproved !== OvertimeStatus.PENDING) {
          return (
            <Box display="flex" gap={1}>
              <Button
                size="small"
                variant="contained"
                color="success"
                disabled
                onClick={() => handleApprove(row)}
              >
                Approve
              </Button>

              <Button
                size="small"
                variant="contained"
                color="error"
                disabled
                onClick={() => handleReject(row)}
              >
                Reject
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="error"
                disabled={deleteMutation.isPending}
                onClick={() => handleDelete(row)}
              >
                Delete
              </Button>
            </Box>
          );
        } else {
          return (
            <Box display="flex" gap={1}>
              <Button
                size="small"
                variant="contained"
                color="success"
                disabled={mutation.isPending}
                onClick={() => handleApprove(row)}
              >
                Approve
              </Button>

              <Button
                size="small"
                variant="contained"
                color="error"
                disabled={mutation.isPending}
                onClick={() => handleReject(row)}
              >
                Reject
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="error"
                disabled={deleteMutation.isPending}
                onClick={() => handleDelete(row)}
              >
                Delete
              </Button>
            </Box>
          );
        }
      },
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
          placeholder="Tìm overtime"
        />

        <OvertimeFilter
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
          title="Danh sách overtime"
          data={data?.data?.items || []}
          columns={columns}
        />
      )}

      {/* PAGINATION */}
      <TablePagination
        page={page}
        totalPages={Math.ceil(
          (data?.data?.total || 0) / (data?.data?.pageSize || 1),
        )}
        onChange={(v) => setPage(Number(v))}
      />
      <ConfirmDeleteModal
        open={openDelete}
        onClose={() => {
          setOpenDelete(false);
          setSelectedDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        loading={deleteMutation.isPending}
        content={`Bạn có chắc muốn xóa đơn tăng ca ID "${selectedDelete?.id}" không?`}
      />
    </Box>
  );
};

export default OvertimeList;
