import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import {
    Typography,
    Box,
    CircularProgress,
    Button,
} from "@mui/material";
import { checkInFaceApi } from "./attendanceService";

const CheckIn: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("Initializing...");
    const [processing, setProcessing] = useState(false);
    const [done, setDone] = useState(false);

    // ================= INIT =================
    useEffect(() => {
        init();
        return () => stopCamera();
    }, []);

    const init = async () => {
        setLoading(true);
        setDone(false);
        setStatus("Loading models...");

        const MODEL_URL = "/models";

        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
            faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        ]);

        await startCamera();
    };

    // ================= CAMERA =================
    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
            });

            const video = videoRef.current!;
            video.srcObject = stream;

            await new Promise<void>((resolve) => {
                video.onloadedmetadata = () => resolve();
            });

            await video.play();

            setLoading(false);
            setStatus("Nhấn nút để bắt đầu nhận diện");
        } catch (err: any) {
            setStatus("Không mở được camera ❌ " + err.message);
        }
    };

    const stopCamera = () => {
        const stream = videoRef.current?.srcObject as MediaStream;
        stream?.getTracks().forEach((track) => track.stop());
        if (videoRef.current) videoRef.current.srcObject = null;
    };

    // ================= DETECT ON CLICK =================
    const handleDetect = async () => {
        if (!videoRef.current || processing) return;

        setProcessing(true);
        setStatus("Đang nhận diện...");

        const detection = await faceapi
            .detectSingleFace(
                videoRef.current,
                new faceapi.TinyFaceDetectorOptions()
            )
            .withFaceLandmarks()
            .withFaceDescriptor();

        if (!detection) {
            setStatus("Không tìm thấy khuôn mặt ❌");
            setProcessing(false);
            return;
        }

        try {
            setStatus("Đang check-in...");

            const res = await checkInFaceApi({
                embeddingImage: Array.from(detection.descriptor),
            });

            setStatus(res.data + " ✅");
        } catch (err: any) {
            setStatus(err?.response?.data?.Message || "Lỗi ❌");
        }

        setDone(true);
        setProcessing(false);
        stopCamera();
    };

    // ================= REFRESH =================
    const handleRefresh = async () => {
        stopCamera();
        await new Promise((r) => setTimeout(r, 400));
        await init();
    };

    // ================= UI =================
    return (
        <Box display="flex" flexDirection="column" alignItems="center" gap={3} p={4}>
            <Typography variant="h5" fontWeight="bold">
                Face Check-In
            </Typography>

            <video
                ref={videoRef}
                autoPlay
                muted
                style={{
                    width: 400,
                    borderRadius: 16,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                }}
            />

            {loading && <CircularProgress />}

            <Typography>{status}</Typography>

            {/* BUTTON */}
            {!done && (
                <Button
                    variant="contained"
                    onClick={handleDetect}
                    disabled={processing}
                >
                    {processing ? "Đang xử lý..." : "Bắt đầu nhận diện"}
                </Button>
            )}

            {done && (
                <Button variant="outlined" onClick={handleRefresh}>
                    Thử lại
                </Button>
            )}
        </Box>
    );
};

export default CheckIn;