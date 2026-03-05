"use client";

import { checkInHistory } from "@/lib/seed-data";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Link from "next/link";

export default function HistoryPage() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col min-h-screen"
        >
            <div className="px-5 pt-12 pb-4 flex items-center gap-4">
                <Link href="/profile" className="w-10 h-10 flex items-center justify-center border-thin border-white/20">
                    <ArrowLeft className="w-4 h-4 text-white/60" strokeWidth={1.5} />
                </Link>
                <div>
                    <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Activity</p>
                    <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">CHECK-IN HISTORY</h1>
                </div>
            </div>

            <div className="px-5 py-4 space-y-2">
                {checkInHistory.map((record, index) => (
                    <motion.div
                        key={record.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.04 }}
                        className="border-thin border-white/10 p-4 flex items-center justify-between"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 flex items-center justify-center bg-white/5">
                                <Calendar className="w-4 h-4 text-white/30" strokeWidth={1.5} />
                            </div>
                            <div>
                                <p className="text-xs text-white/70 tracking-wider">{record.type}</p>
                                <p className="text-[10px] text-white/30 mt-0.5">{record.date}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-white/25">
                            <Clock className="w-3 h-3" />
                            <span className="text-[10px]">{record.time}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
