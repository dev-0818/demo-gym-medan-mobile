"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Eye, EyeOff, Hexagon } from "lucide-react";

export default function LoginPage() {
    const [email, setEmail] = useState("marcus.r@email.com");
    const [password, setPassword] = useState("password");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const login = useAppStore((s) => s.login);
    const router = useRouter();

    const handleLogin = () => {
        if (!email || !password) {
            toast.error("Please enter email and password");
            return;
        }
        setLoading(true);
        // Simulate network delay
        setTimeout(() => {
            const success = login(email, password);
            if (success) {
                toast.success("Welcome back, Marcus");
                router.push("/");
            } else {
                toast.error("Invalid credentials");
            }
            setLoading(false);
        }, 800);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-8 bg-black">
            {/* Logo */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center mb-16"
            >
                <div className="w-16 h-16 flex items-center justify-center mb-6 border border-white/10">
                    <Hexagon className="w-8 h-8 text-white" strokeWidth={1} />
                </div>
                <h1 className="text-2xl font-light tracking-[0.4em] text-white">
                    ONYX
                </h1>
                <p className="text-[10px] tracking-[0.5em] text-white/30 mt-1 uppercase">
                    Gym & Fitness
                </p>
            </motion.div>

            {/* Login Form */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full max-w-sm space-y-5"
            >
                <div>
                    <label className="text-[9px] tracking-[0.2em] text-white/30 uppercase block mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-transparent border-thin border-white/15 px-4 py-3.5 text-xs text-white placeholder:text-white/20 focus:border-white/40 outline-none transition-colors tracking-wider"
                        placeholder="Enter your email"
                    />
                </div>

                <div>
                    <label className="text-[9px] tracking-[0.2em] text-white/30 uppercase block mb-2">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                            className="w-full bg-transparent border-thin border-white/15 px-4 py-3.5 text-xs text-white placeholder:text-white/20 focus:border-white/40 outline-none transition-colors tracking-wider"
                            placeholder="Enter your password"
                        />
                        <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2"
                            type="button"
                        >
                            {showPassword ? (
                                <EyeOff className="w-4 h-4 text-white/30" />
                            ) : (
                                <Eye className="w-4 h-4 text-white/30" />
                            )}
                        </button>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button className="text-[10px] text-white/30 tracking-wider hover:text-white/50 transition-colors">
                        Forgot password?
                    </button>
                </div>

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full py-3.5 bg-white text-black text-[11px] tracking-[0.25em] uppercase font-medium active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                    {loading ? (
                        <motion.span
                            animate={{ opacity: [1, 0.4, 1] }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                        >
                            Signing In...
                        </motion.span>
                    ) : (
                        "Sign In"
                    )}
                </button>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/5" />
                    </div>
                    <div className="relative flex justify-center">
                        <span className="bg-black px-4 text-[9px] text-white/20 tracking-[0.2em] uppercase">
                            or
                        </span>
                    </div>
                </div>

                <button
                    onClick={() => {
                        toast("Demo login — use the Sign In button above");
                    }}
                    className="w-full py-3.5 border-thin border-white/15 text-white/50 text-[11px] tracking-[0.2em] uppercase hover:border-white/30 hover:text-white/70 transition-all active:scale-[0.98]"
                >
                    Continue as Guest
                </button>
            </motion.div>

            {/* Footer */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-16 text-[9px] text-white/15 tracking-[0.15em]"
            >
                © 2026 ONYX GYM. All rights reserved.
            </motion.p>
        </div>
    );
}
