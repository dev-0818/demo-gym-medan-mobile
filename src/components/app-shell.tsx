"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "@/components/bottom-nav";
import { ScanOverlay } from "@/components/scan-overlay";
import { useAppStore } from "@/lib/store";

export function AppShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isLoggedIn = useAppStore((s) => s.isLoggedIn);
    const isLoginPage = pathname === "/login";

    // Show bottom nav only when logged in and not on login page
    const showNav = isLoggedIn && !isLoginPage;

    return (
        <>
            <div className="mobile-shell">
                <main className={showNav ? "pb-20 min-h-screen" : "min-h-screen"}>
                    {children}
                </main>
                {showNav && <BottomNav />}
            </div>
            {/* Scan overlay rendered OUTSIDE mobile-shell so it truly covers the full viewport */}
            {showNav && <ScanOverlay />}
        </>
    );
}
