import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Box, CircularProgress, Typography, Chip, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateStatusApi } from "./leaveRequestService";
import RejectModal from "./RejectModal";
import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import LeaveRequestFilter from "./LeaveRequestFilter";
// ===== TYPES =====
import {
  type LeaveRequestRes,
  LeaveStatus,
  LeaveStatusLabel,
  LeaveRequestType,
  LeaveRequestTypeLabel,
  type LeaveRequestFilterReq,
} from "./leave.request.type";

// ===== API =====
import { listApi } from "./leaveRequestService";

const LeaveRequestList = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>("");

  // ✅ FIX: thêm filter state
  const [filter, setFilter] = useState<LeaveRequestFilterReq>({});
  const queryClient = useQueryClient();
  const [openReject, setOpenReject] = useState(false);
  const [selectedRow, setSelectedRow] = useState<LeaveRequestRes | null>(null);

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: any) => updateStatusApi(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      setOpenReject(false);
    },
  });
  // ===== QUERY =====
  const { data, isLoading, isError } = useQuery({
    queryKey: ["leave-requests", page, search, filter],
    queryFn: () => listApi({ page, search }, filter),
    keepPreviousData: true,
  });
  const handleApprove = (row: LeaveRequestRes) => {
    updateMutation.mutate({
      id: row.id,
      payload: {
        leaveStatus: LeaveStatus.APPROVED,
        reason: row.reason,
      },
    });
  };

  const handleReject = (row: LeaveRequestRes) => {
    setSelectedRow(row);
    setOpenReject(true);
  };

  const handleConfirmReject = (rejectReason: string) => {
    if (!selectedRow) return;

    updateMutation.mutate({
      id: selectedRow.id,
      payload: {
        leaveStatus: LeaveStatus.REJECTED,
        reason: selectedRow.reason,
        rejectReason,
      },
    });
  };
  // ===== COLUMNS =====
  const columns = [
    { key: "id", label: "ID" },
    {
      key: "employee",
      label: "Nhân viên",
      render: (row: LeaveRequestRes) => row.employee?.fullname,
    },
    {
      key: "fromDate",
      label: "Từ ngày",
      render: (row: LeaveRequestRes) =>
        new Date(row.fromDate).toLocaleDateString(),
    },
    {
      key: "toDate",
      label: "Đến ngày",
      render: (row: LeaveRequestRes) =>
        new Date(row.toDate).toLocaleDateString(),
    },
    { key: "totalDays", label: "Số ngày nghỉ" },
    {
      key: "leaveRequestType",
      label: "Loại nghỉ",
      render: (row: LeaveRequestRes) =>
        LeaveRequestTypeLabel[row.leaveRequestType as LeaveRequestType],
    },
    {
      key: "leaveStatus",
      label: "Trạng thái",
      render: (row: LeaveRequestRes) => {
        const status = row.leaveStatus as LeaveStatus;

        const colorMap: any = {
          [LeaveStatus.PENDING]: "warning",
          [LeaveStatus.APPROVED]: "success",
          [LeaveStatus.REJECTED]: "error",
        };

        return (
          <Chip
            label={LeaveStatusLabel[status]}
            color={colorMap[status]}
            size="small"
          />
        );
      },
    },
    { key: "reason", label: "Lý do" },
    {
      key: "actions",
      label: "Hành động",
      render: (row: LeaveRequestRes) => {
        if (row.leaveStatus !== LeaveStatus.PENDING) {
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
            </Box>
          );
        } else {
          return (
            <Box display="flex" gap={1}>
              <Button
                size="small"
                variant="contained"
                color="success"
                onClick={() => handleApprove(row)}
              >
                Approve
              </Button>
              <Button
                size="small"
                variant="contained"
                color="error"
                onClick={() => handleReject(row)}
              >
                Reject
              </Button>
            </Box>
          );
        }
      },
    },
  ];

  return (
    <Box>
      {/* ===== HEADER ===== */}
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
          onFilter={(f) => {
            setFilter(f);
            setPage(1);
          }}
        />
      </Box>

      {/* ===== CONTENT ===== */}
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

      {/* ===== PAGINATION ===== */}
      <TablePagination
        page={page}
        totalPages={Math.ceil(
          (data?.data?.total || 0) / (data?.data?.pageSize || 1),
        )}
        onChange={(value) => setPage(Number(value))}
      />
      <RejectModal
        open={openReject}
        onClose={() => setOpenReject(false)}
        onConfirm={handleConfirmReject}
        loading={updateMutation.isPending}
      />
    </Box>
  );
};

export default LeaveRequestList;
