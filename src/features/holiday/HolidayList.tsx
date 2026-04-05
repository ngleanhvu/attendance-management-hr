import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteApi, listApi } from "./holidayService";
import { Box, CircularProgress, Typography } from "@mui/material";
import CommonTable from "../../shared/components/CommonTable";
import TablePagination from "../../shared/components/TablePagination";
import SearchBox from "../../shared/components/SearchBox";
import HolidayCreateForm from "./HolidayCreateForm";
import HolidayUpdateForm from "./HolidayUpdateForm";
import ConfirmDeleteModal from "../../shared/components/ConfrimDeleteModal";

export interface HolidayRes {
  id: number;
  name: string;
  totalDay: number;
  description: string;
  month: number;
  year: number;
  fromDate: Date;
  toDate: Date;
}

const HolidayList = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>("");

  const [openUpdate, setOpenUpdate] = useState(false);
  const [selectedRow, setSelectedRow] = useState<HolidayRes | null>(null);

  const [openDelete, setOpenDelete] = useState(false);
  const [selectedDelete, setSelectedDelete] = useState<HolidayRes | null>(null);

  const queryClient = useQueryClient();

  const paramStr = `page=${page}&search=${encodeURIComponent(search)}`;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["holidays", paramStr],
    queryFn: () => listApi(paramStr),
    keepPreviousData: true,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["holidays"] });
      setOpenDelete(false);
      alert('Delete holiday successfully')
    },
    onError: (error: any) => {
       alert(error?.response?.data?.Message || "Error")
    }
  });

  const handleEdit = (row: HolidayRes) => {
    setSelectedRow(row);
    setOpenUpdate(true);
  };

  const handleDeleteClick = (row: HolidayRes) => {
    setSelectedDelete(row);
    setOpenDelete(true);
  };

  const handleConfirmDelete = () => {
    if (selectedDelete) {
      deleteMutation.mutate(selectedDelete.id);
    }
  };

  // ✅ format date hiển thị đẹp
  const formatDate = (date: any) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("vi-VN");
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Tên ngày nghỉ" },
    { key: "totalDay", label: "Số ngày" },
    { key: "description", label: "Mô tả" },
    { key: "month", label: "Tháng" },
    { key: "year", label: "Năm" },
    {
      key: "fromDate",
      label: "Từ ngày",
      render: (row: HolidayRes) => formatDate(row.fromDate),
    },
    {
      key: "toDate",
      label: "Đến ngày",
      render: (row: HolidayRes) => formatDate(row.toDate),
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
          placeholder="Tìm kiếm ngày nghỉ"
          width={220}
        />
        <HolidayCreateForm />
      </Box>

      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Đã có lỗi xảy ra!</Typography>
      ) : (
        <CommonTable
          title="Danh sách ngày nghỉ"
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
            },
          ]}
        />
      )}

      <TablePagination
        page={page}
        totalPages={Math.ceil(
          (data?.data?.total || 0) / (data?.data?.pageSize || 1)
        )}
        onChange={(value) => setPage(Number(value))}
      />

      {/* Update */}
      {selectedRow && (
        <HolidayUpdateForm
          id={selectedRow.id}
          data={selectedRow}
          open={openUpdate}
          handleClose={() => setOpenUpdate(false)}
        />
      )}

      {/* Delete */}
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

export default HolidayList;