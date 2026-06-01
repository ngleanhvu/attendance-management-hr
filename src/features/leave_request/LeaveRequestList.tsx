import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Box, Button, Chip, CircularProgress, Typography } from "@mui/material";

import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import ConfirmDeleteModal from "../../shared/components/ConfrimDeleteModal";

import LeaveRequestFilter from "./LeaveRequestFilter";
import RejectModal from "./RejectModal";

import {
  type LeaveRequestRes,
  LeaveStatus,
  LeaveStatusLabel,
  type LeaveRequestFilterReq,
} from "./leave.request.type";

import {
  listApi,
  updateStatusApi,
  deleteApi,
} from "./leaveRequestService";

const LeaveRequestList = () => {
  const queryClient = useQueryClient();

  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>("");
  const [filter, setFilter] = useState<LeaveRequestFilterReq>({});

  const [openReject, setOpenReject] = useState<boolean>(false);
  const [selectedReject, setSelectedReject] = useState<LeaveRequestRes | null>(
    null,
  );

  const [openDelete, setOpenDelete] = useState<boolean>(false);
  const [selectedDelete, setSelectedDelete] = useState<LeaveRequestRes | null>(
    null,
  );

  const { data, isLoading, isError } = useQuery({
    queryKey: ["leave-requests", page, search, filter],
    queryFn: () => listApi({ page, search }, filter),
    keepPreviousData: true,
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: {
        leaveStatus: LeaveStatus;
        reason?: string;
        rejectReason?: string;
      };
    }) => updateStatusApi(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      setOpenReject(false);
      setSelectedReject(null);
    },

    onError: (error: any) => {
      alert(error?.response?.data?.Message || "Lỗi cập nhật đơn nghỉ phép");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteApi(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      setOpenDelete(false);
      setSelectedDelete(null);
      alert("Xóa đơn nghỉ phép thành công");
    },

    onError: (error: any) => {
      alert(error?.response?.data?.Message || "Lỗi xóa đơn nghỉ phép");
    },
  });

  const handleApprove = (row: LeaveRequestRes) => {
    updateMutation.mutate(
      {
        id: row.id,
        payload: {
          leaveStatus: LeaveStatus.APPROVED,
          reason: row.reason,
        },
      },
      {
        onSuccess: () => {
          alert("Duyệt đơn thành công");
        },
      },
    );
  };

  const handleReject = (row: LeaveRequestRes) => {
    setSelectedReject(row);
    setOpenReject(true);
  };

  const handleConfirmReject = (rejectReason: string) => {
    if (!selectedReject) return;

    updateMutation.mutate({
      id: selectedReject.id,
      payload: {
        leaveStatus: LeaveStatus.REJECTED,
        reason: selectedReject.reason,
        rejectReason,
      },
    });
  };

  const handleDelete = (row: LeaveRequestRes) => {
    setSelectedDelete(row);
    setOpenDelete(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedDelete) return;

    deleteMutation.mutate(selectedDelete.id);
  };

  const getStatusColor = (status: LeaveStatus) => {
    switch (status) {
      case LeaveStatus.PENDING:
        return "warning";
      case LeaveStatus.APPROVED:
        return "success";
      case LeaveStatus.REJECTED:
        return "error";
      default:
        return "default";
    }
  };

  const columns = [
    {
      key: "id",
      label: "ID",
    },
    {
      key: "employee",
      label: "Nhân viên",
      render: (row: LeaveRequestRes) => row.employee?.fullname || "-",
    },
    {
      key: "fromDate",
      label: "Từ ngày",
      render: (row: LeaveRequestRes) =>
        new Date(row.fromDate).toLocaleDateString("vi-VN"),
    },
    {
      key: "toDate",
      label: "Đến ngày",
      render: (row: LeaveRequestRes) =>
        new Date(row.toDate).toLocaleDateString("vi-VN"),
    },
    {
      key: "totalDays",
      label: "Số ngày nghỉ",
    },
    {
      key: "leaveStatus",
      label: "Trạng thái",
      render: (row: LeaveRequestRes) => {
        const status = row.leaveStatus as LeaveStatus;

        return (
          <Chip
            label={LeaveStatusLabel[status]}
            color={getStatusColor(status) as any}
            size="small"
          />
        );
      },
    },
    {
      key: "reason",
      label: "Lý do",
      render: (row: LeaveRequestRes) => row.reason || "-",
    },
    {
      key: "actions",
      label: "Hành động",
      render: (row: LeaveRequestRes) => {
        const isPending = row.leaveStatus === LeaveStatus.PENDING;

        return (
          <Box display="flex" gap={1}>
            <Button
              size="small"
              variant="contained"
              color="success"
              disabled={!isPending || updateMutation.isPending}
              onClick={() => handleApprove(row)}
            >
              Approve
            </Button>

            <Button
              size="small"
              variant="contained"
              color="error"
              disabled={!isPending || updateMutation.isPending}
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
      },
    },
  ];

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" mb={2}>
        <SearchBox
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Tìm kiếm đơn nghỉ phép"
          width={250}
        />

        <LeaveRequestFilter
          onFilter={(value) => {
            setFilter(value);
            setPage(1);
          }}
        />
      </Box>

      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Đã có lỗi xảy ra!</Typography>
      ) : (
        <CommonTable
          title="Danh sách đơn nghỉ phép"
          data={data?.data?.items || []}
          columns={columns}
        />
      )}

      <TablePagination
        page={page}
        totalPages={Math.ceil(
          (data?.data?.total || 0) / (data?.data?.pageSize || 1),
        )}
        onChange={(value) => setPage(Number(value))}
      />

      <RejectModal
        open={openReject}
        onClose={() => {
          setOpenReject(false);
          setSelectedReject(null);
        }}
        onConfirm={handleConfirmReject}
        loading={updateMutation.isPending}
      />

      <ConfirmDeleteModal
        open={openDelete}
        onClose={() => {
          setOpenDelete(false);
          setSelectedDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        loading={deleteMutation.isPending}
        content={`Bạn có chắc muốn xóa đơn nghỉ phép ID "${selectedDelete?.id}" không?`}
      />
    </Box>
  );
};

export default LeaveRequestList;