"use client";

import { trainer } from "@/lib/seed-data";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, Star, Users, Activity } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function TrainerPage() {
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
                    <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Your Coach</p>
                    <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">TRAINER</h1>
                </div>
            </div>

            {/* Trainer Profile */}
            <div className="px-5 py-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-thin border-white/10 p-5"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border-thin border-white/10">
                            <span className="text-xl font-light text-white/60">AV</span>
                        </div>
                        <div>
                            <h2 className="text-base font-light tracking-wider text-white">{trainer.name}</h2>
                            <p className="text-[11px] text-white/40 mt-0.5">{trainer.specialty}</p>
                            <p className="text-[10px] text-white/25 mt-0.5">{trainer.experience} experience</p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        <div className="text-center py-3 bg-white/[0.03] border-thin border-white/5">
                            <div className="flex items-center justify-center gap-1 mb-1">
                                <Users className="w-3 h-3 text-white/30" />
                            </div>
                            <p className="text-lg font-light text-white">{trainer.stats.clients}</p>
                            <p className="text-[8px] text-white/25 tracking-[0.15em] uppercase mt-0.5">Clients</p>
                        </div>
                        <div className="text-center py-3 bg-white/[0.03] border-thin border-white/5">
                            <div className="flex items-center justify-center gap-1 mb-1">
                                <Activity className="w-3 h-3 text-white/30" />
                            </div>
                            <p className="text-lg font-light text-white">{trainer.stats.sessions.toLocaleString()}</p>
                            <p className="text-[8px] text-white/25 tracking-[0.15em] uppercase mt-0.5">Sessions</p>
                        </div>
                        <div className="text-center py-3 bg-white/[0.03] border-thin border-white/5">
                            <div className="flex items-center justify-center gap-1 mb-1">
                                <Star className="w-3 h-3 text-white/30" />
                            </div>
                            <p className="text-lg font-light text-white">{trainer.stats.rating}</p>
                            <p className="text-[8px] text-white/25 tracking-[0.15em] uppercase mt-0.5">Rating</p>
                        </div>
                    </div>

                    {/* Bio */}
                    <div className="mb-6">
                        <h3 className="text-[9px] tracking-[0.2em] text-white/25 uppercase mb-2">About</h3>
                        <p className="text-xs text-white/50 leading-relaxed">{trainer.bio}</p>
                    </div>

                    {/* Contact */}
                    <div className="pt-4 border-t border-white/5 space-y-3">
                        <div>
                            <p className="text-[9px] text-white/25 tracking-[0.15em] uppercase">Next Session</p>
                            <p className="text-xs text-white/60 mt-1">{trainer.nextSession}</p>
                        </div>
                        <button
                            onClick={() => toast("Message sent to " + trainer.name)}
                            className="w-full py-3 bg-white text-black text-[11px] tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                        >
                            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                            Message Trainer
                        </button>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
