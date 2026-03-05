"use client";

import { promos } from "@/lib/seed-data";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PromoCarousel() {
    const [current, setCurrent] = useState(0);
    const [progress, setProgress] = useState(0);

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % promos.length);
        setProgress(0);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    next();
                    return 0;
                }
                return prev + 2;
            });
        }, 100);

        return () => clearInterval(interval);
    }, [next]);

    return (
        <div className="relative w-full aspect-[2/1] overflow-hidden bg-black">
            <AnimatePresence mode="wait">
                <motion.div
                    key={promos[current].id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                >
                    {/* Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${promos[current].image})` }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    </div>

                    {/* Text overlay */}
                    <div className="absolute bottom-6 left-5 right-5">
                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-2xl font-light tracking-[0.15em] text-white mb-1"
                        >
                            {promos[current].title}
                        </motion.h2>
                        <motion.p
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.35 }}
                            className="text-xs text-white/60 tracking-wider"
                        >
                            {promos[current].subtitle}
                        </motion.p>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Progress indicators */}
            <div className="absolute bottom-0 left-0 right-0 flex gap-[2px]">
                {promos.map((_, i) => (
                    <div key={i} className="flex-1 h-[2px] bg-white/20 overflow-hidden">
                        <div
                            className="h-full bg-white transition-all duration-100 ease-linear"
                            style={{
                                width: i < current ? "100%" : i === current ? `${progress}%` : "0%",
                            }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
