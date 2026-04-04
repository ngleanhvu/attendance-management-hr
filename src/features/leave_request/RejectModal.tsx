import { useState } from "react";
import { Modal, Box, TextField, Button, Typography } from "@mui/material";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  loading?: boolean;
}

const RejectModal = ({ open, onClose, onConfirm, loading }: Props) => {
  const [reason, setReason] = useState("");

  const handleSubmit = () => {
    if (!reason.trim()) return;
    onConfirm(reason);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        bgcolor="white"
        p={3}
        borderRadius={2}
        width={400}
        mx="auto"
        mt="15%"
      >
        <Typography mb={2}>Nhập lý do từ chối</Typography>

        <TextField
          fullWidth
          multiline
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <Box mt={2} display="flex" justifyContent="flex-end" gap={1}>
          <Button onClick={onClose}>Hủy</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleSubmit}
            disabled={loading}
          >
            Xác nhận
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default RejectModal;