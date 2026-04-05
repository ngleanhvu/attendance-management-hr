import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
  Stack,
} from "@mui/material";

interface Column {
  key: string;
  label: string;
  render?: (row: Record<string, any>) => React.ReactNode; // thêm render
}

interface TableButton {
  label: string;
  color?: "primary" | "secondary" | "error" | "success" | "info" | "warning";
  onClick: (row: Record<string, any>) => void;
  size?: "small" | "medium" | "large";
  // ✅ thêm dòng này
  disabled?: (row: Record<string, any>) => boolean;
}

interface CommonTableProps {
  title: string;
  data: Array<Record<string, any>>;
  columns: Column[];
  rowButtons?: TableButton[];
}

const CommonTable: React.FC<CommonTableProps> = ({
  title,
  data,
  columns,
  rowButtons,
}) => {
  if (!data || data.length === 0) {
    return <Typography sx={{ p: 2 }}>Không có dữ liệu</Typography>;
  }

  return (
    <TableContainer component={Paper}>
      <Typography variant="h6" sx={{ p: 2 }}>
        {title}
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell key={col.key}>{col.label}</TableCell>
            ))}
            {rowButtons && rowButtons.length > 0 && (
              <TableCell>Action</TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, idx) => (
            <TableRow key={idx}>
              {columns.map((col) => (
                <TableCell key={col.key}>
                  {col.render ? col.render(row) : row[col.key]}
                </TableCell>
              ))}
              {rowButtons && rowButtons.length > 0 && (
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    {rowButtons.map((btn, index) => (
                      <Button
                        key={index}
                        variant="contained"
                        color={btn.color || "primary"}
                        size={btn.size || "small"}
                        onClick={() => btn.onClick(row)}
                        disabled={btn.disabled ? btn.disabled(row) : false}
                      >
                        {btn.label}
                      </Button>
                    ))}
                  </Stack>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CommonTable;
