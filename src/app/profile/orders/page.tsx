"use client";

import { orderHistory } from "@/lib/seed-data";
import { motion } from "framer-motion";
import { ArrowLeft, Package, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function OrdersPage() {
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
                    <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Purchases</p>
                    <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">ORDER HISTORY</h1>
                </div>
            </div>

            <div className="px-5 py-4 space-y-3">
                {orderHistory.map((order, index) => (
                    <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-thin border-white/10 p-4"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <Package className="w-4 h-4 text-white/30" strokeWidth={1.5} />
                                <span className="text-[10px] text-white/40 tracking-wider">{order.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-white/30" />
                                <span className="text-[9px] text-white/30 tracking-wider uppercase">{order.status}</span>
                            </div>
                        </div>
                        <div className="space-y-1 mb-3">
                            {order.items.map((item, i) => (
                                <p key={i} className="text-xs text-white/60 tracking-wider">{item}</p>
                            ))}
                        </div>
                        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                            <span className="text-[9px] text-white/25 tracking-[0.15em] uppercase">Total</span>
                            <span className="text-sm font-light text-white">${order.total}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
