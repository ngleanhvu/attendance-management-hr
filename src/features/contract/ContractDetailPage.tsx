import React from "react";
import {
  Drawer,
  Box,
  Typography,
  Divider,
  IconButton,
  Chip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { ContractRes } from "./contract.type";

interface ContractDetailDrawerProps {
  contract: ContractRes | null;
  open: boolean;
  onClose: () => void;
}

const ContractDetailPage: React.FC<ContractDetailDrawerProps> = ({
  contract,
  open,
  onClose,
}) => {
  const sectionTitleStyle = {
    fontWeight: "bold",
    fontSize: 12,
    color: "gray",
    mb: 1,
    mt: 2,
  };

  const renderField = (label: string, value: React.ReactNode) => (
    <Box display="flex" justifyContent="space-between" mb={1}>
      <Typography variant="body2" fontWeight="bold" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2">{value || "-"}</Typography>
    </Box>
  );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { width: 400, p: 3, overflowY: "auto", bgcolor: "#fff" },
      }}
    >
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h6" fontWeight="bold">
          CONTRACT DETAIL
        </Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* No Data */}
      {!contract && (
        <Typography textAlign="center">No contract data</Typography>
      )}

      {/* Contract Info */}
      {contract && (
        <Box>
          {/* HEADER */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" fontWeight="bold">
              {contract.contractNumber}
            </Typography>

            <Chip
              label={contract.contractType}
              size="small"
              sx={{ mt: 1 }}
            />
          </Box>

          {/* BASIC */}
          <Typography sx={sectionTitleStyle}>BASIC</Typography>
          <Box>
            {renderField("Start Date", contract.startDate)}
            {renderField("End Date", contract.endDate)}
            {renderField("Signed Date", contract.signedDate)}
          </Box>

          {/* SALARY */}
          <Typography sx={sectionTitleStyle}>SALARY</Typography>
          <Box>
            {renderField("Base Salary", contract.baseSalary)}
            {renderField("Tax", contract.tax)}
            {renderField("OT Rate", contract.overTimeRate)}
          </Box>

          {/* WORK */}
          <Typography sx={sectionTitleStyle}>WORK</Typography>
          <Box>
            {renderField("Working/Month", contract.workingPerMonth)}
            {renderField("Leave/Month", contract.totalLeavingsPerMonth)}
          </Box>

          {/* ALLOWANCE */}
          <Typography sx={sectionTitleStyle}>ALLOWANCE</Typography>
          <Box>
            {renderField("Lunch", contract.allowanceLunchBreak)}
            {renderField("Park", contract.allowancePark)}
          </Box>

          {/* EMPLOYEE */}
          <Typography sx={sectionTitleStyle}>EMPLOYEE</Typography>
          <Box>
            {renderField("Name", contract.employee?.fullName)}
          </Box>

          {/* DESCRIPTION */}
          <Typography sx={sectionTitleStyle}>DESCRIPTION</Typography>
          <Box>
            <Typography variant="body2">
              {contract.description || "-"}
            </Typography>
          </Box>
        </Box>
      )}
    </Drawer>
  );
};

export default ContractDetailPage;