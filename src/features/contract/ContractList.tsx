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
  ContractType
} from "./contract.type";
const ContractStatusColor: Record<ContractStatus, "success" | "error" | "warning"> = {
  [ContractStatus.ACTIVE]: "success",
  [ContractStatus.EXPIRED]: "error",
  [ContractStatus.NOT_ACTIVE]: "warning",
};

const ContractTypeColor: Record<ContractType, "primary" | "info" | "secondary" | "warning" | "default"> = {
  [ContractType.PROBATION]: "info",
  [ContractType.FIXED_TERM]: "primary",
  [ContractType.INDEFINITE_TERM]: "secondary",
  [ContractType.SEASONAL]: "warning",
  [ContractType.INTERNSHIP]: "default",
};
const ContractList = () => {
  const queryClient = useQueryClient();

  // ================= STATE =================
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const [selectedDelete, setSelectedDelete] = useState<any>(null);
  const [openDelete, setOpenDelete] = useState(false);

  const [selectedUpdate, setSelectedUpdate] = useState<any>(null);
  const [openUpdate, setOpenUpdate] = useState(false);

  const [selectedContract, setSelectedContract] = useState<any>(null);
  const [openDetail, setOpenDetail] = useState(false);

  // 👉 ACTIVE
  const [selectedActive, setSelectedActive] = useState<any>(null);
  const [openActive, setOpenActive] = useState(false);

  // ================= QUERY =================
  const { data, isLoading, isError } = useQuery({
    queryKey: ["contracts", page, search],
    queryFn: () => listApi(`page=${page}&search=${search}`)
  });

  // ================= MUTATION =================
  const deleteMutation = useMutation({
    mutationFn: deleteApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contracts"] });
      setOpenDelete(false);
      alert('Delete successfully')
    },
    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const updateStatusMutation = useMutation({
  mutationFn: ({ id, employeeId }: { id: number; employeeId: number }) =>
    updateStatus(id, employeeId),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["contracts"] });
    alert('Update status successfully')
  },
  onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
  }
});

  // ================= HANDLER =================
  const handleOpenDetail = (row: any) => {
    setSelectedContract(row);
    setOpenDetail(true);
  };

  const handleConfirmActive = () => {
    updateStatusMutation.mutate({
      id: selectedActive.id,
      employeeId:
        selectedActive.employee?.id || selectedActive.employeeId
    });
    setOpenActive(false);
  };

  // ================= FORMAT =================
  const formatCurrency = (value?: number) =>
    value != null
      ? new Intl.NumberFormat("vi-VN", {
          style: "currency",
          currency: "VND"
        }).format(value)
      : "-";

  // ================= COLUMNS =================
  const columns = [
    { key: "id", label: "ID" },

    {
      key: "contractNumber",
      label: "Số hợp đồng"
    },

    {
      key: "employee",
      label: "Nhân viên",
      render: (row: any) =>
        row.employee ? (
          <div>
            <div style={{ fontWeight: 500 }}>
              {row.employee.fullName}
            </div>
            <div style={{ fontSize: 12, color: "#888" }}>
              {row.employee.email}
            </div>
          </div>
        ) : (
          `ID: ${row.employeeId}`
        )
    },

    {
      key: "contractType",
      label: "Loại",
      render: (row: any) => (
        <Chip
          label={ContractTypeLabel[row.contractType] || row.contractType}
          color={ContractTypeColor[row.contractType] || "default"}
          variant="outlined"
        />
      )
    },

    {
      key: "baseSalary",
      label: "Lương",
      render: (row: any) => (
        <span style={{ fontWeight: 600, color: "#2e7d32" }}>
          {formatCurrency(row.baseSalary)}
        </span>
      )
    },

   {
      key: "contractStatus",
      label: "Trạng thái",
      render: (row: any) => (
        <Chip
          label={ContractStatusLabel[row.contractStatus]}
          color={ContractStatusColor[row.contractStatus] || "default"}
          variant="filled"
        />
      )
    } 
  ];

  // ================= RENDER =================
  return (
    <Box>
      {/* HEADER */}
      <Box display="flex" justifyContent="space-between" mb={2}>
        <SearchBox value={search} onChange={setSearch} />
        <ContractCreateForm />
      </Box>

      {/* TABLE */}
      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Lỗi!</Typography>
      ) : (
        <CommonTable
          title="Danh sách hợp đồng"
          data={data?.data?.items}
          columns={columns}
          rowButtons={[
            {
              label: "Sửa",
              color: "primary",
              onClick: (row) => {
                setSelectedUpdate(row);
                setOpenUpdate(true);
              }
            },
            {
              label: "Xóa",
              color: "error",
              onClick: (row) => {
                setSelectedDelete(row);
                setOpenDelete(true);
              }
            },
            {
              label: "Active",
              color: "success",
             disabled: (row) =>
  row.contractStatus === ContractStatus.ACTIVE ||
  row.contractStatus === ContractStatus.EXPIRED,
              onClick: (row) => {
                setSelectedActive(row);
                setOpenActive(true);
              }
            },
            {
              label: "Chi tiết",
              color: "primary",
              onClick: (row) => handleOpenDetail(row)
            }
          ]}
        />
      )}

      {/* PAGINATION */}
      <TablePagination
        page={page}
        totalPages={Math.ceil((data?.data?.total || 0) / 10)}
        onChange={setPage}
      />

      {/* DELETE MODAL */}
      <ConfirmDeleteModal
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={() =>
          deleteMutation.mutate(selectedDelete.id)
        }
        loading={deleteMutation.isPending}
        content={`Xóa hợp đồng "${selectedDelete?.contractNumber}"?`}
      />

      {/* ACTIVE MODAL */}
      <ConfirmDeleteModal
        open={openActive}
        onClose={() => setOpenActive(false)}
        onConfirm={handleConfirmActive}
        loading={updateStatusMutation.isPending}
        title="Kích hoạt hợp đồng"
        content={`Bạn có chắc muốn kích hoạt hợp đồng "${selectedActive?.contractNumber}"?`}
      />

      {/* UPDATE */}
      {selectedUpdate && (
        <ContractUpdateForm
          open={openUpdate}
          onClose={() => setOpenUpdate(false)}
          data={selectedUpdate}
        />
      )}

      {/* DETAIL */}
      <ContractDetailPage
        contract={selectedContract}
        open={openDetail}
        onClose={() => setOpenDetail(false)}
      />
    </Box>
  );
};

export default ContractList;