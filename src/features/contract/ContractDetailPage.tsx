import React from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Chip,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import type { ContractRes } from "./contract.type";

import {
  formatCurrency,
  formatNumber,
  formatDate,
} from "./../../shared/utils/formatter";

interface Props {
  contract: ContractRes | null;
  open: boolean;
  onClose: () => void;
}

const ContractDetailPage: React.FC<Props> = ({
  contract,
  open,
  onClose,
}) => {
  const renderField = (label: string, value: React.ReactNode) => (
    <Box>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography fontWeight={500}>{value || "-"}</Typography>
    </Box>
  );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 420,
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          p: 2,
          borderBottom: "1px solid #eee",
          position: "sticky",
          top: 0,
          bgcolor: "#fff",
          zIndex: 1,
        }}
      >
        <Box display="flex" justifyContent="space-between">
          <Typography fontWeight={600}>
            Contract Detail
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>

      {/* CONTENT */}
      <Box sx={{ p: 2, overflowY: "auto", flex: 1 }}>
        {!contract && (
          <Typography textAlign="center">
            No contract data
          </Typography>
        )}

        {contract && (
          <>
            {/* HEADER INFO */}
            <Box textAlign="center" mb={3}>
              <Typography fontWeight={600} fontSize={18}>
                {contract.contractNumber}
              </Typography>

              <Chip
                label={contract.contractType}
                size="small"
                sx={{ mt: 1 }}
              />
            </Box>

            {/* BASIC */}
            <Section title="Basic Information">
              {renderField("Start Date", formatDate(contract.startDate))}
              {renderField("End Date", formatDate(contract.endDate))}
              {renderField("Signed Date", formatDate(contract.signedDate))}
            </Section>

            {/* SALARY */}
            <Section title="Salary">
              {renderField("Base Salary", formatCurrency(contract.baseSalary))}
              {renderField("Tax", formatNumber(contract.tax))}
              {renderField("OT Rate", formatNumber(contract.overTimeRate))}
            </Section>

            {/* WORK */}
            <Section title="Work">
              {renderField(
                "Working/Month",
                formatNumber(contract.workingPerMonth)
              )}
              {renderField(
                "Leave/Month",
                formatNumber(contract.totalLeavingsPerMonth)
              )}
            </Section>

            {/* ALLOWANCE */}
            <Section title="Allowance">
              {renderField(
                "Lunch",
                formatCurrency(contract.allowanceLunchBreak)
              )}
              {renderField(
                "Park",
                formatCurrency(contract.allowancePark)
              )}
            </Section>

            {/* EMPLOYEE */}
            <Section title="Employee">
              {renderField("Name", contract.employee?.fullName)}
            </Section>

            {/* DESCRIPTION */}
            <Section title="Description">
              <Typography variant="body2">
                {contract.description || "-"}
              </Typography>
            </Section>
          </>
        )}
      </Box>
    </Drawer>
  );
};

export default ContractDetailPage;



// ✅ COMPONENT NHỎ TÁI SỬ DỤNG
const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <Box
    sx={{
      p: 2,
      borderRadius: 2,
      bgcolor: "#fafafa",
      mb: 2,
    }}
  >
    <Typography fontWeight={600} mb={1}>
      {title}
    </Typography>

    <Stack spacing={1.5}>{children}</Stack>
  </Box>
);