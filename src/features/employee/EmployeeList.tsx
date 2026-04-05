import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteApi, listApi } from "./employeeService";
import {
  Box,
  CircularProgress,
  Typography,
  Avatar,
  Chip
} from "@mui/material";
import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import EmployeeCreateForm from "./EmployeeCreateForm";
import EmployeeUpdateForm from "./EmployeeUpdateForm";
// sửa chính tả
import EmployeeDetailPage from "./EmployeeDetailPage";
import ConfirmDeleteModal from "../../shared/components/ConfrimDeleteModal";

const EmployeeList = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>("");

  const [openUpdate, setOpenUpdate] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);

  const [openDelete, setOpenDelete] = useState(false);
  const [selectedDelete, setSelectedDelete] = useState<any>(null);

  const [openDetail, setOpenDetail] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState<any>(null);

  const queryClient = useQueryClient();

  const paramStr = `page=${page}&search=${encodeURIComponent(search)}`;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["employees", paramStr],
    queryFn: () => listApi(paramStr),
    keepPreviousData: true,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      setOpenDelete(false);
      alert('Delete employee successfully')
    },
    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const handleEdit = (row: any) => {
    setSelectedRow(row);
    setOpenUpdate(true);
  };

  const handleDeleteClick = (row: any) => {
    setSelectedDelete(row);
    setOpenDelete(true);
  };

  const handleDetail = (row: any) => {
    setSelectedDetail(row);
    setOpenDetail(true);
  };

  const handleConfirmDelete = () => {
    if (selectedDelete) {
      deleteMutation.mutate(selectedDelete.id);
    }
  };

  const columns = [
    {
      key: "thumbnail",
      label: "Avatar",
      render: (row: any) => (
        <Avatar
          src={row.thumbnail}
          alt={row.fullName}
          sx={{ width: 40, height: 40 }}
          onError={(e) => {
            e.currentTarget.src = "/default-avatar.png";
          }}
        />
      ),
    },
    { key: "code", label: "Mã NV" },
    { key: "fullname", label: "Họ tên" },
    { key: "email", label: "Email" },
    {
      key: "gender",
      label: "Giới tính",
      render: (row: any) => (row.gender ? "Nam" : "Nữ"),
    },
    {
      key: "userStatus",
      label: "Trạng thái",
      render: (row: any) => (
        <Chip
          label={row.userStatus === 1 ? "Hoạt động" : "Ngừng"}
          color={row.userStatus === 1 ? "success" : "default"}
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
          placeholder="Tìm kiếm nhân viên"
          width={200}
        />
        <EmployeeCreateForm />
      </Box>

      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Đã có lỗi xảy ra!</Typography>
      ) : (
        <CommonTable
          title="Danh sách nhân viên"
          data={data?.data?.items}
          columns={columns}
          rowButtons={[
            { label: "Sửa", color: "primary", onClick: handleEdit },
            { label: "Xóa", color: "error", onClick: handleDeleteClick },
            { label: "Xem chi tiết", color: "info", onClick: handleDetail },
          ]}
        />
      )}

      <TablePagination
        page={page}
        totalPages={Math.ceil((data?.data?.total || 0) / (data?.data?.pageSize || 1))}
        onChange={(value) => setPage(Number(value))}
      />

      {openUpdate && selectedRow && (
        <EmployeeUpdateForm
          employeeId={selectedRow.id}
          open={openUpdate}
          handleClose={() => {
            setOpenUpdate(false);
            setSelectedRow(null);
          }}
        />
      )}

      {openDetail && selectedDetail && (
        <EmployeeDetailPage
          employeeId={selectedDetail.id}
          open={openDetail}
          onClose={() => setOpenDetail(false)}
        />
      )}

      <ConfirmDeleteModal
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={handleConfirmDelete}
        loading={deleteMutation.isLoading}
        content={`Bạn có chắc muốn xóa "${selectedDelete?.fullname}" không?`}
      />
    </Box>
  );
};

export default EmployeeList;