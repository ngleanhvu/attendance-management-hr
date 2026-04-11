import { useRef, useState } from "react";
import * as faceapi from "face-api.js";

export const useFaceRecognition = () => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [status, setStatus] = useState("Initializing...");
    const [loading, setLoading] = useState(true);

    const loadModels = async () => {
        const MODEL_URL = "/models";

        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
        await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);

        setStatus("Models loaded");
    };

    const startCamera = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });

        if (videoRef.current) {
            videoRef.current.srcObject = stream;
            await videoRef.current.play();
        }

        setLoading(false);
        setStatus("Camera ready");
    };

    const detectFaceIn3s = async () => {
        if (!videoRef.current) return null;

        setStatus("Scanning face in 3 seconds...");

        const start = Date.now();

        while (Date.now() - start < 3000) {
            const detection = await faceapi
                .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceDescriptor();

            if (detection) {
                return detection.descriptor;
            }
        }

        return null;
    };

    return {
        videoRef,
        status,
        loading,
        setStatus,
        loadModels,
        startCamera,
        detectFaceIn3s
    };
};