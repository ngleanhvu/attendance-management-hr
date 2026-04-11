import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import {
    Button,
    Typography,
    Box,
    CircularProgress,
    TextField,
} from "@mui/material";
import { registerFaceApi } from "./attendanceService";


const FaceRegister: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("Initializing...");
    const [email, setEmail] = useState("");

    // ================= LOAD MODEL =================
    useEffect(() => {
        let isMounted = true;

        const loadModels = async () => {
            const MODEL_URL = "/models";

            await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
            await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
            await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);

            if (isMounted) {
                setStatus("Models loaded");
                startCamera();
            }
        };

        loadModels();

        return () => {
            isMounted = false;
        };
    }, []);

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
            setStatus("Camera ready");
        } catch (err: any) {
            setStatus("Cannot access camera ❌ " + err.message);
        }
    };

    // ================= REGISTER =================
    const handleRegister = async () => {
        if (!videoRef.current) return;

        if (!email) {
            setStatus("Please enter email ❌");
            return;
        }

        setStatus("Detecting face...");

        const detection = await faceapi
            .detectSingleFace(
                videoRef.current,
                new faceapi.TinyFaceDetectorOptions()
            )
            .withFaceLandmarks()
            .withFaceDescriptor();

        if (!detection) {
            setStatus("No face detected ❌");
            return;
        }

        const embedding = Array.from(detection.descriptor);

        try {
            setStatus("Sending to server...");
            console.log("REGISTER FACE:", { email, embedding });
            await registerFaceApi({
                email: email,
                embeddingImage: embedding,
            });

            setStatus("Face registered successfully ✅");
        } catch (err: any) {
            console.error(err);
            setStatus("Register failed ❌");
        }
    };

    // ================= UI =================
    return (
        <Box display="flex" flexDirection="column" alignItems="center" gap={3} p={4}>
            <Typography variant="h5" fontWeight="bold">
                Face Registration
            </Typography>

            {/* INPUT EMAIL */}
            <TextField
                label="Employee Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                style={{ maxWidth: 400 }}
            />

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

            {/* BUTTON */}
            {loading ? (
                <CircularProgress />
            ) : (
                <Button variant="contained" onClick={handleRegister}>
                    Register Face
                </Button>
            )}

            {/* STATUS */}
            <Typography>{status}</Typography>
        </Box>
    );
};

export default FaceRegister;