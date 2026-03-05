"use client";

import { useState, useEffect } from "react";
import { classes, weekDays } from "@/lib/seed-data";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, User } from "lucide-react";
import { useRouter } from "next/navigation";

function IntensityDots({ level }: { level: number }) {
    return (
        <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
                <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full ${i < level ? "bg-white" : "bg-white/15"
                        }`}
                />
            ))}
        </div>
    );
}

export default function SchedulePage() {
    const [selectedDay, setSelectedDay] = useState("MON");
    const { bookedClasses, toggleBookClass, isLoggedIn } = useAppStore();
    const router = useRouter();

    useEffect(() => {
        if (!isLoggedIn) router.replace("/login");
    }, [isLoggedIn, router]);

    if (!isLoggedIn) return null;

    const filteredClasses = classes.filter((c) => c.day === selectedDay);

    const handleBook = (classId: string, className: string) => {
        const isNowBooked = toggleBookClass(classId);
        if (isNowBooked) {
            toast.success(`Booked: ${className}`);
        } else {
            toast(`Cancelled: ${className}`);
        }
    };

    // Generate dates for the current week
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));

    const weekDates = weekDays.map((day, i) => {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);
        return {
            day,
            date: date.getDate(),
            isToday: date.toDateString() === today.toDateString(),
        };
    });

    return (
        <div className="flex flex-col">
            {/* Header */}
            <div className="px-5 pt-12 pb-4">
                <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
                    Book
                </p>
                <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">
                    THE GRID
                </h1>
            </div>

            {/* Week Day Selector */}
            <div className="px-3 pb-4">
                <div className="flex gap-1 overflow-x-auto no-scrollbar">
                    {weekDates.map((item) => (
                        <button
                            key={item.day}
                            onClick={() => setSelectedDay(item.day)}
                            className={`flex flex-col items-center min-w-[48px] py-3 px-2 transition-all ${selectedDay === item.day
                                ? "bg-white text-black"
                                : "text-white/40 hover:text-white/60"
                                }`}
                        >
                            <span className="text-[9px] tracking-[0.15em] uppercase font-medium">
                                {item.day}
                            </span>
                            <span
                                className={`text-lg font-light mt-0.5 ${item.isToday && selectedDay !== item.day
                                    ? "text-white"
                                    : ""
                                    }`}
                            >
                                {item.date}
                            </span>
                            {item.isToday && (
                                <div
                                    className={`w-1 h-1 rounded-full mt-1 ${selectedDay === item.day ? "bg-black" : "bg-white"
                                        }`}
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Class List */}
            <div className="px-5 pb-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedDay}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3"
                    >
                        {filteredClasses.length > 0 ? (
                            filteredClasses.map((cls, index) => {
                                const isBooked = bookedClasses.has(cls.id);
                                return (
                                    <motion.div
                                        key={cls.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="border-thin border-white/10 p-4"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="text-sm font-light tracking-wider text-white">
                                                    {cls.name}
                                                </h3>
                                                <div className="flex items-center gap-2 mt-2">
                                                    <User className="w-3 h-3 text-white/30" />
                                                    <span className="text-[11px] text-white/40">
                                                        {cls.instructor}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <div className="flex items-center gap-1.5">
                                                        <Clock className="w-3 h-3 text-white/30" />
                                                        <span className="text-[11px] text-white/40">
                                                            {cls.time} · {cls.duration}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 mt-2.5">
                                                    <span className="text-[9px] text-white/30 tracking-wider uppercase">
                                                        Intensity
                                                    </span>
                                                    <IntensityDots level={cls.intensity} />
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <button
                                                    onClick={() => handleBook(cls.id, cls.name)}
                                                    className={`px-4 py-2 text-[10px] tracking-[0.15em] uppercase transition-all active:scale-95 ${isBooked
                                                        ? "bg-white/10 text-white/70"
                                                        : "bg-white text-black"
                                                        }`}
                                                >
                                                    {isBooked ? "Booked" : "Book"}
                                                </button>
                                                <span className="text-[9px] text-white/25">
                                                    {cls.spots} spots left
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })
                        ) : (
                            <div className="flex items-center justify-center py-20">
                                <p className="text-xs text-white/30 tracking-wider">
                                    No classes scheduled
                                </p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
