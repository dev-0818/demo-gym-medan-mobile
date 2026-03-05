"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, CalendarDays, User, ScanLine } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";

const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/catalog", label: "Catalog", icon: ShoppingBag },
    { href: "#scan", label: "SCAN", icon: ScanLine, isScan: true },
    { href: "/schedule", label: "Schedule", icon: CalendarDays },
    { href: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
    const pathname = usePathname();
    const setScanOpen = useAppStore((s) => s.setScanOpen);

    return (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-black/95 backdrop-blur-xl border-t border-white/10 z-50">
            <div className="flex items-center justify-around h-16 px-2">
                {navItems.map((item) => {
                    if (item.isScan) {
                        return (
                            <button
                                key="scan"
                                onClick={() => setScanOpen(true)}
                                className="relative -mt-6 flex items-center justify-center"
                                aria-label="Scan QR Code"
                            >
                                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.15)] active:scale-95 transition-transform">
                                    <ScanLine className="w-6 h-6 text-black" strokeWidth={1.5} />
                                </div>
                            </button>
                        );
                    }

                    const isActive =
                        item.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="flex flex-col items-center gap-1 py-2 px-3 relative"
                        >
                            <item.icon
                                className={`w-5 h-5 transition-colors ${isActive ? "text-white" : "text-white/40"
                                    }`}
                                strokeWidth={isActive ? 2 : 1.5}
                            />
                            <span
                                className={`text-[10px] tracking-widest uppercase transition-colors ${isActive ? "text-white" : "text-white/40"
                                    }`}
                            >
                                {item.label}
                            </span>
                            {isActive && (
                                <motion.div
                                    layoutId="nav-indicator"
                                    className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-8 h-[2px] bg-white"
                                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                                />
                            )}
                        </Link>
                    );
                })}
            </div>
            {/* Safe area padding for notched devices */}
            <div className="h-[env(safe-area-inset-bottom)]" />
        </nav>
    );
}
