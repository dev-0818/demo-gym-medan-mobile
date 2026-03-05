"use client";

import { userProfile } from "@/lib/seed-data";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
    ChevronRight,
    Key,
    Clock,
    ShoppingBag,
    Phone,
    Dumbbell,
    LogOut,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

const actionItems = [
    {
        label: "Change Password",
        icon: Key,
        href: "/profile/change-password",
    },
    {
        label: "History Check-in",
        icon: Clock,
        href: "/profile/history",
    },
    {
        label: "Product Purchase",
        icon: ShoppingBag,
        href: "/profile/orders",
    },
    {
        label: "Emergency Contact",
        icon: Phone,
        href: "/profile/emergency-contact",
    },
    {
        label: "Personal Trainer",
        icon: Dumbbell,
        href: "/profile/trainer",
    },
];

export default function ProfilePage() {
    const { isLoggedIn, logout } = useAppStore();
    const router = useRouter();

    useEffect(() => {
        if (!isLoggedIn) router.replace("/login");
    }, [isLoggedIn, router]);

    if (!isLoggedIn) return null;

    const handleLogout = () => {
        logout();
        toast("Logged out successfully");
        router.push("/login");
    };

    return (
        <div className="flex flex-col">
            {/* Header */}
            <div className="px-5 pt-12 pb-6">
                <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
                    Account
                </p>
                <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">
                    THE IDENTITY
                </h1>
            </div>

            {/* Status Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-5 border-thin border-white/10 p-5"
            >
                <div className="flex items-start justify-between">
                    <div>
                        <h2 className="text-2xl font-light tracking-[0.2em] text-white">
                            {userProfile.status}
                        </h2>
                        <p className="text-[10px] text-white/30 tracking-[0.15em] mt-1 uppercase">
                            {userProfile.tier} Tier · Since {userProfile.memberSince}
                        </p>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border-thin border-white/10">
                        <span className="text-base font-light text-white/60">
                            {userProfile.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                        </span>
                    </div>
                </div>

                {/* Membership Detail */}
                <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-[9px] text-white/25 tracking-[0.15em] uppercase">
                            Membership
                        </p>
                        <p className="text-xs text-white/60 mt-1">
                            {userProfile.membership}
                        </p>
                    </div>
                    <div>
                        <p className="text-[9px] text-white/25 tracking-[0.15em] uppercase">
                            Renewal Date
                        </p>
                        <p className="text-xs text-white/60 mt-1">
                            {userProfile.renewalDate}
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Action Hub */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mx-5 mt-6 mb-8"
            >
                <div className="border-thin border-white/10 divide-y divide-white/5">
                    {actionItems.map((item, index) => (
                        <motion.div
                            key={item.href}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 + index * 0.04 }}
                        >
                            <Link
                                href={item.href}
                                className="flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.02] transition-colors active:bg-white/[0.04]"
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon
                                        className="w-4 h-4 text-white/30"
                                        strokeWidth={1.5}
                                    />
                                    <span className="text-xs tracking-wider text-white/70">
                                        {item.label}
                                    </span>
                                </div>
                                <ChevronRight
                                    className="w-4 h-4 text-white/20"
                                    strokeWidth={1.5}
                                />
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* Logout */}
                <button
                    onClick={handleLogout}
                    className="w-full mt-4 py-3.5 border-thin border-red-500/20 flex items-center justify-center gap-2 text-red-400/70 hover:text-red-400 hover:border-red-500/40 transition-all active:scale-[0.98]"
                >
                    <LogOut className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-xs tracking-[0.15em] uppercase">Logout</span>
                </button>
            </motion.div>
        </div>
    );
}
