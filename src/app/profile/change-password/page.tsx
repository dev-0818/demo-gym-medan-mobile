"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function ChangePasswordPage() {
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [current, setCurrent] = useState("");
    const [newPass, setNewPass] = useState("");
    const [confirm, setConfirm] = useState("");

    const handleSave = () => {
        if (!current || !newPass || !confirm) {
            toast.error("Please fill in all fields");
            return;
        }
        if (newPass !== confirm) {
            toast.error("Passwords do not match");
            return;
        }
        toast.success("Password updated successfully");
        setCurrent("");
        setNewPass("");
        setConfirm("");
    };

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
                    <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Security</p>
                    <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">PASSWORD</h1>
                </div>
            </div>

            <div className="px-5 py-6 space-y-5">
                <div>
                    <label className="text-[9px] tracking-[0.2em] text-white/30 uppercase block mb-2">Current Password</label>
                    <div className="relative">
                        <input
                            type={showCurrent ? "text" : "password"}
                            value={current}
                            onChange={(e) => setCurrent(e.target.value)}
                            className="w-full bg-transparent border-thin border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/20 focus:border-white/40 outline-none transition-colors"
                            placeholder="Enter current password"
                        />
                        <button onClick={() => setShowCurrent(!showCurrent)} className="absolute right-3 top-1/2 -translate-y-1/2">
                            {showCurrent ? <EyeOff className="w-3.5 h-3.5 text-white/30" /> : <Eye className="w-3.5 h-3.5 text-white/30" />}
                        </button>
                    </div>
                </div>

                <div>
                    <label className="text-[9px] tracking-[0.2em] text-white/30 uppercase block mb-2">New Password</label>
                    <div className="relative">
                        <input
                            type={showNew ? "text" : "password"}
                            value={newPass}
                            onChange={(e) => setNewPass(e.target.value)}
                            className="w-full bg-transparent border-thin border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/20 focus:border-white/40 outline-none transition-colors"
                            placeholder="Enter new password"
                        />
                        <button onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2">
                            {showNew ? <EyeOff className="w-3.5 h-3.5 text-white/30" /> : <Eye className="w-3.5 h-3.5 text-white/30" />}
                        </button>
                    </div>
                </div>

                <div>
                    <label className="text-[9px] tracking-[0.2em] text-white/30 uppercase block mb-2">Confirm Password</label>
                    <input
                        type="password"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        className="w-full bg-transparent border-thin border-white/15 px-4 py-3 text-xs text-white placeholder:text-white/20 focus:border-white/40 outline-none transition-colors"
                        placeholder="Re-enter new password"
                    />
                </div>

                <button
                    onClick={handleSave}
                    className="w-full py-3.5 bg-white text-black text-[11px] tracking-[0.2em] uppercase font-medium active:scale-[0.98] transition-transform mt-4"
                >
                    Update Password
                </button>
            </div>
        </motion.div>
    );
}
