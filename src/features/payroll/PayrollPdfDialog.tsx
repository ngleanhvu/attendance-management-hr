import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Box,
    CircularProgress,
    Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { exportApi } from "./payrollService";

interface Props {
    payrollId: number | null;
    open: boolean;
    onClose: () => void;
}

const PayrollPdfDialog = ({ payrollId, open, onClose }: Props) => {
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);

    // ================= QUERY =================
    const { data, isLoading } = useQuery({
        queryKey: ["payroll-pdf", payrollId],
        queryFn: () => exportApi(payrollId!),
        enabled: !!payrollId && open,
        staleTime: 1000 * 60 * 5, // cache 5 phút
    });

    // ================= HANDLE BLOB =================
    useEffect(() => {
        if (!data) return;

        const url = URL.createObjectURL(data);
        setPdfUrl(url);

        return () => {
            URL.revokeObjectURL(url);
        };
    }, [data]);

    // ================= ACTION =================
    const handleDownload = () => {
        if (!pdfUrl || !payrollId) return;

        const a = document.createElement("a");
        a.href = pdfUrl;
        a.download = `payslip-${payrollId}.pdf`;
        a.click();
    };

    const handlePrint = () => {
        if (!pdfUrl) return;

        const iframe = document.createElement("iframe");
        iframe.style.display = "none";
        iframe.src = pdfUrl;
        document.body.appendChild(iframe);
        iframe.contentWindow?.print();
    };

    // ================= UI =================
    return (
        <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
            <DialogTitle>
                Xem Payslip
                <IconButton
                    onClick={onClose}
                    sx={{ position: "absolute", right: 10, top: 10 }}
                >
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent>
                {isLoading ? (
                    <Box textAlign="center">
                        <CircularProgress />
                    </Box>
                ) : (
                    <>
                        {pdfUrl && (
                            <iframe
                                src={pdfUrl}
                                width="100%"
                                height="600px"
                                style={{ border: "1px solid #ccc", borderRadius: 8 }}
                            />
                        )}

                        <Box mt={2} display="flex" gap={2}>
                            <Button variant="contained" onClick={handleDownload}>
                                Tải xuống
                            </Button>

                            <Button variant="outlined" onClick={handlePrint}>
                                In
                            </Button>
                        </Box>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default PayrollPdfDialog;