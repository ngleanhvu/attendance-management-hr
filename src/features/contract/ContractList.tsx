import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Box, CircularProgress, Typography, Chip } from "@mui/material";

import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import ConfirmDeleteModal from "../../shared/components/ConfrimDeleteModal";

import ContractUpdateForm from "./ContractUpdateForm";
import ContractCreateForm from "./ContractCreateForm";
import ContractDetailPage from "./ContractDetailPage";

import { listApi, deleteApi, updateStatus } from "./contractService";
import {
  ContractStatusLabel,
  ContractTypeLabel,
  ContractStatus,
  ContractType,
  type ContractRes,
} from "./contract.type";

const ContractStatusColor: Record<
  ContractStatus,
  "success" | "error" | "warning"
> = {
  [ContractStatus.ACTIVE]: "success",
  [ContractStatus.EXPIRED]: "error",
  [ContractStatus.NOT_ACTIVE]: "warning",
};

const ContractTypeColor: Record<
  ContractType,
  "primary" | "info" | "secondary"
> = {
  [ContractType.PROBATION]: "info",
  [ContractType.OFFICIAL]: "primary",
  [ContractType.INTERNSHIP]: "secondary",
};

const ContractList = () => {
  const queryClient = useQueryClient();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const [selectedDelete, setSelectedDelete] = useState<ContractRes | null>(null);
  const [openDelete, setOpenDelete] = useState(false);

  const [selectedUpdate, setSelectedUpdate] = useState<ContractRes | null>(null);
  const [openUpdate, setOpenUpdate] = useState(false);

  const [selectedContract, setSelectedContract] = useState<ContractRes | null>(null);
  const [openDetail, setOpenDetail] = useState(false);

  const [selectedActive, setSelectedActive] = useState<ContractRes | null>(null);
  const [openActive, setOpenActive] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["contracts", page, search],
    queryFn: () => listApi(`page=${page}&search=${search}`),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contracts"] });
      setOpenDelete(false);
      setSelectedDelete(null);
      alert("Xóa thành công");
    },
    onError: (error: any) => {
      alert(error?.response?.data?.Message || "Lỗi");
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, contractStatus }: { id: number; contractStatus: number }) =>
      updateStatus(id, contractStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contracts"] });
      setOpenActive(false);
      setSelectedActive(null);
      alert("Cập nhật trạng thái thành công");
    },
    onError: (error: any) => {
      alert(error?.response?.data?.Message || "Lỗi");
    },
  });

  const handleOpenDetail = (row: ContractRes) => {
    setSelectedContract(row);
    setOpenDetail(true);
  };

  const handleConfirmActive = () => {
    if (!selectedActive) return;

    updateStatusMutation.mutate({
      id: selectedActive.id,
      contractStatus: selectedActive.contractStatus === 1 ? 3 : 1,
    });
  };

  const formatCurrency = (value?: number) =>
    value != null
      ? new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(value)
      : "-";

  const columns = [
    { key: "id", label: "ID" },

    {
      key: "contractNumber",
      label: "Số hợp đồng",
    },

    {
      key: "employee",
      label: "Nhân viên",
      render: (row: ContractRes) =>
        row.employee ? (
          <div>
            <div style={{ fontWeight: 500 }}>{row.employee.fullName}</div>
            <div style={{ fontSize: 12, color: "#888" }}>
              {row.employee.email}
            </div>
          </div>
        ) : (
          `ID: ${row.employeeId}`
        ),
    },

    {
      key: "contractType",
      label: "Loại",
      render: (row: ContractRes) => (
        <Chip
          label={ContractTypeLabel[row.contractType] || "Không xác định"}
          color={ContractTypeColor[row.contractType] || "default"}
          variant="outlined"
          size="small"
        />
      ),
    },

    {
      key: "baseSalary",
      label: "Lương",
      render: (row: ContractRes) => (
        <span style={{ fontWeight: 600, color: "#2e7d32" }}>
          {formatCurrency(row.baseSalary)}
        </span>
      ),
    },

    {
      key: "contractStatus",
      label: "Trạng thái",
      render: (row: ContractRes) => (
        <Chip
          label={ContractStatusLabel[row.contractStatus] || "Không xác định"}
          color={ContractStatusColor[row.contractStatus] || "default"}
          variant="filled"
          size="small"
        />
      ),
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
        />
        <ContractCreateForm />
      </Box>

      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Lỗi!</Typography>
      ) : (
        <CommonTable
          title="Danh sách hợp đồng"
          data={data?.data?.items || []}
          columns={columns}
          rowButtons={[
            {
              label: "Sửa",
              color: "primary",
              onClick: (row: ContractRes) => {
                setSelectedUpdate(row);
                setOpenUpdate(true);
              },
            },
            {
              label: "Xóa",
              color: "error",
              onClick: (row: ContractRes) => {
                setSelectedDelete(row);
                setOpenDelete(true);
              },
            },
            {
              label: "Cập nhật trạng thái",
              color: "warning",
              onClick: (row: ContractRes) => {
                setSelectedActive(row);
                setOpenActive(true);
              },
            },
            {
              label: "Chi tiết",
              color: "primary",
              onClick: (row: ContractRes) => handleOpenDetail(row),
            },
          ]}
        />
      )}

      <TablePagination
        page={page}
        totalPages={Math.ceil((data?.data?.total || 0) / 10)}
        onChange={(value) => setPage(Number(value))}
      />

      <ConfirmDeleteModal
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={() => {
          if (!selectedDelete) return;
          deleteMutation.mutate(selectedDelete.id);
        }}
        loading={deleteMutation.isPending}
        content={`Xóa hợp đồng "${selectedDelete?.contractNumber}"?`}
      />

      <ConfirmDeleteModal
        open={openActive}
        onClose={() => setOpenActive(false)}
        onConfirm={handleConfirmActive}
        loading={updateStatusMutation.isPending}
        title={
          selectedActive?.contractStatus === ContractStatus.ACTIVE
            ? "Chấm dứt hợp đồng"
            : "Kích hoạt hợp đồng"
        }
        content={
          selectedActive?.contractStatus === ContractStatus.ACTIVE
            ? `Bạn có chắc muốn chấm dứt hợp đồng "${selectedActive?.contractNumber}"?`
            : `Bạn có chắc muốn kích hoạt hợp đồng "${selectedActive?.contractNumber}"?`
        }
      />

      {selectedUpdate && (
        <ContractUpdateForm
          open={openUpdate}
          onClose={() => setOpenUpdate(false)}
          data={selectedUpdate}
        />
      )}

      <ContractDetailPage
        contract={selectedContract}
        open={openDetail}
        onClose={() => setOpenDetail(false)}
      />
    </Box>
  );
};

export default ContractList;