import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteApi, listApi } from "./departmentService";
import { Box, CircularProgress, Typography } from "@mui/material";
import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import DepartmentCreateForm from "./DepartmentCreateForm";
import DepartmentUpdateForm from "./DepartmentUpdateForm";
import ConfirmDeleteModal from "../../shared/components/ConfrimDeleteModal";

const DepartmentList = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>("");
  const [openUpdate, setOpenUpdate] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedDelete, setSelectedDelete] = useState<any>(null);
  const handleDeleteClick = (row: any) => {
    setSelectedDelete(row);
    setOpenDelete(true);
  };
  const paramStr = `page=${page}&search=${encodeURIComponent(search)}`;
  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Tên phòng ban" },
    { key: "description", label: "Mô tả" },
  ];
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["departments", paramStr],
    queryFn: () => listApi(paramStr),
    keepPreviousData: true,
  });
  const deleteMutation = useMutation({
    mutationFn: deleteApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      setOpenDelete(false);
      alert('Delete department successfully')
    },
    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });
  const handleEdit = (row: any) => {
    setSelectedRow(row);
    setOpenUpdate(true);
  };
  const handleConfirmDelete = () => {
    if (selectedDelete) {
      deleteMutation.mutate(selectedDelete.id);
    }
  };
  return (
    <Box>
      <Box display="flex" justifyContent="space-between" mb={2}>
       <SearchBox
          value={search}
          onChange={(value) => {
            setSearch(value);  
            setPage(1);
          }}
          placeholder="Tìm kiếm phòng ban"
          width={200}
        />
        <DepartmentCreateForm />
      </Box>

      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Đã có lỗi xảy ra!</Typography>
      ) : (
        <CommonTable
          title="Danh sách phòng ban"
          data={data?.data?.items}
          columns={columns}
          rowButtons={[
            {
              label: "Sửa",
              color: "primary",
              onClick: (row) => handleEdit(row),
            },
            {
              label: "Xóa",
              color: "error",
              onClick: (row) => handleDeleteClick(row),
            }
          ]}
        />
      )}
      <TablePagination
        page={page}
        totalPages={Math.ceil((data?.data?.total || 0) / (data?.data?.pageSize || 1))}
        onChange={(value) => setPage(Number(value))}
      />
      {selectedRow && (
        <DepartmentUpdateForm
          id={selectedRow.id}
          data={{
            name: selectedRow.name,
            description: selectedRow.description,
          }}
          open={openUpdate}
          handleClose={() => setOpenUpdate(false)}
        />
      )}
      <ConfirmDeleteModal
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onConfirm={handleConfirmDelete}
        loading={deleteMutation.isPending}
        content={`Bạn có chắc muốn xóa "${selectedDelete?.name}" không?`}
      />
    </Box>
  );
};

export default DepartmentList;