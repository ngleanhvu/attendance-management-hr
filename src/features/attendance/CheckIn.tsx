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
    const intervalRef = useRef<any>(null);

    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("Initializing...");
    const [done, setDone] = useState(false);

    const faceStartTimeRef = useRef<number | null>(null);
    const statusRef = useRef<string>("");

    // ================= SAFE STATUS =================
    const setStatusSafe = (newStatus: string) => {
        if (statusRef.current !== newStatus) {
            statusRef.current = newStatus;
            setStatus(newStatus);
        }
    };

    // ================= INIT =================
    useEffect(() => {
        init();

        return () => {
            stopDetection();
        };
    }, []);

    const init = async () => {
        setLoading(true);
        setDone(false);
        faceStartTimeRef.current = null;

        setStatusSafe("Loading models...");

        const MODEL_URL = "/models";

        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
        await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);

        setStatusSafe("Starting camera...");
        await startCamera();
    };

    // ================= CAMERA =================
    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
            });

            if (videoRef.current) {
                const video = videoRef.current;
                video.srcObject = stream;

                video.onloadedmetadata = () => {
                    video.play().catch(() => { });
                };
            }

            setLoading(false);
            setStatusSafe("Đưa mặt vào camera (giữ 3s)");

            startDetection();
        } catch (err: any) {
            setStatusSafe("Không mở được camera ❌ " + err.message);
        }
    };

    // ================= DETECT =================
    const startDetection = () => {
        intervalRef.current = setInterval(async () => {
            if (!videoRef.current || done) return;

            const detection = await faceapi
                .detectSingleFace(
                    videoRef.current,
                    new faceapi.TinyFaceDetectorOptions()
                )
                .withFaceLandmarks()
                .withFaceDescriptor();

            if (detection) {
                // 👉 bắt đầu đếm
                if (!faceStartTimeRef.current) {
                    faceStartTimeRef.current = Date.now();
                    setStatusSafe("Đã nhận diện... giữ yên ⏳");
                } else {
                    const duration = Date.now() - faceStartTimeRef.current;

                    if (duration >= 3000) {
                        await handleCheckIn(detection.descriptor);
                    }
                }
            } else {
                // 👉 chỉ reset khi trước đó có mặt
                if (faceStartTimeRef.current !== null) {
                    faceStartTimeRef.current = null;
                    setStatusSafe("Không thấy khuôn mặt ❌");
                }
            }
        }, 500);
    };

    // ================= STOP =================
    const stopDetection = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };

    // ================= CHECK IN =================
    const handleCheckIn = async (descriptorData: Float32Array) => {
        stopDetection();
        setStatusSafe("Đang check-in...");

        const descriptor = Array.from(descriptorData);

        try {
            const res = await checkInFaceApi({
                embeddingImage: descriptor,
            });

            setStatusSafe(res.data + " ✅");
        } catch (err: any) {
            setStatusSafe(err?.response?.data?.Message || "Lỗi ❌");
        }

        setDone(true);
    };

    // ================= REFRESH =================
    const handleRefresh = async () => {
        stopDetection();
        faceStartTimeRef.current = null;
        await init();
    };

    // ================= UI =================
    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            gap={3}
            p={4}
        >
            <Typography variant="h5" fontWeight="bold">
                Face Check-In (Auto 1 lần)
            </Typography>

            {/* VIDEO */}
            <Box>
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
            </Box>

            {/* LOADING */}
            {loading && <CircularProgress />}

            {/* STATUS */}
            <Typography>{status}</Typography>

            {/* REFRESH */}
            {done && (
                <Button variant="contained" onClick={handleRefresh}>
                    Thử lại
                </Button>
            )}
        </Box>
    );
};

export default CheckIn;