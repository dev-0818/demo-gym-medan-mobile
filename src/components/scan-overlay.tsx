"use client";

import { useAppStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";

export function ScanOverlay() {
    const { scanOpen, setScanOpen, setCheckedIn } = useAppStore();
    const [scanned, setScanned] = useState(false);
    const [hasCamera, setHasCamera] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
        }
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
    }, []);

    const startCamera = useCallback(async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 640 } },
                audio: false,
            });
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play();
            }
            setHasCamera(true);
        } catch {
            setHasCamera(false);
        }
    }, []);

    useEffect(() => {
        if (scanOpen && !scanned) {
            startCamera();
        }
        return () => stopCamera();
    }, [scanOpen, scanned, startCamera, stopCamera]);

    const handleScan = () => {
        setScanned(true);
        setCheckedIn(true);
        stopCamera();
        setTimeout(() => {
            setScanned(false);
            setScanOpen(false);
        }, 2000);
    };

    const handleClose = () => {
        stopCamera();
        setScanOpen(false);
        setScanned(false);
        setHasCamera(false);
    };

    return (
        <AnimatePresence>
            {scanOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black"
                >
                    {/* Close button */}
                    <button
                        onClick={handleClose}
                        className="absolute top-14 right-6 w-10 h-10 flex items-center justify-center border border-white/15 z-20"
                    >
                        <X className="w-5 h-5 text-white/70" strokeWidth={1.5} />
                    </button>
                    <p className="absolute top-16 left-6 text-[10px] tracking-[0.3em] text-white/40 uppercase z-20">
                        QR Check-in
                    </p>

                    {!scanned ? (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex flex-col items-center gap-10 z-10 w-full px-10"
                        >
                            {/* Scan frame */}
                            <div className="relative w-full aspect-square max-w-[280px] overflow-hidden bg-neutral-900">
                                {/* Camera video (if available) */}
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    muted
                                    className={`absolute inset-0 w-full h-full object-cover ${hasCamera ? "opacity-100" : "opacity-0"}`}
                                />

                                {/* Mock camera viewfinder (fallback when no camera) */}
                                {!hasCamera && (
                                    <div className="absolute inset-0 bg-neutral-900 overflow-hidden">
                                        {/* Simulated camera noise / texture */}
                                        <div className="absolute inset-0 opacity-20"
                                            style={{
                                                backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.03) 0%, transparent 50%),
                          radial-gradient(circle at 70% 60%, rgba(255,255,255,0.02) 0%, transparent 50%)`,
                                            }}
                                        />
                                        {/* Viewfinder crosshair */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-8 h-[1px] bg-white/15" />
                                        </div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-[1px] h-8 bg-white/15" />
                                        </div>
                                        {/* Pulsing circle */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <motion.div
                                                className="w-20 h-20 rounded-full border border-white/10"
                                                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.05, 0.2] }}
                                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Corner brackets */}
                                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-white/90 z-10" />
                                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-white/90 z-10" />
                                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-white/90 z-10" />
                                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-white/90 z-10" />

                                {/* Scanning line */}
                                <motion.div
                                    className="absolute left-3 right-3 h-[2px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.6)] z-10"
                                    animate={{ top: ["8%", "88%", "8%"] }}
                                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                                />
                            </div>

                            <div className="text-center space-y-6">
                                <p className="text-white/40 text-[11px] tracking-[0.25em] uppercase">
                                    {hasCamera ? "Point camera at QR code" : "Position QR code to scan"}
                                </p>
                                <button
                                    onClick={handleScan}
                                    className="px-12 py-3.5 bg-white text-black text-[11px] tracking-[0.2em] uppercase font-medium active:scale-95 transition-transform"
                                >
                                    Scan & Check In
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex flex-col items-center gap-5 z-10"
                        >
                            <div className="w-20 h-20 rounded-full border-2 border-white flex items-center justify-center">
                                <CheckCircle2 className="w-10 h-10 text-white" strokeWidth={1.5} />
                            </div>
                            <div className="text-center">
                                <p className="text-white text-sm tracking-[0.25em] uppercase font-light">Checked In</p>
                                <p className="text-white/30 text-xs mt-2 tracking-wider">Welcome back, Marcus</p>
                            </div>
                        </motion.div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
