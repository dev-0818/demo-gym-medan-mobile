"use client";

import { PromoCarousel } from "@/components/promo-carousel";
import { upcomingClass, trainer } from "@/lib/seed-data";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Hexagon,
  MapPin,
  MessageCircle,
  Zap,
} from "lucide-react";

export default function HomePage() {
  const { checkedIn, setCheckedIn, isLoggedIn } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) router.replace("/login");
  }, [isLoggedIn, router]);

  if (!isLoggedIn) return null;

  const handleCheckIn = () => {
    setCheckedIn(true);
    toast.success("Checked in successfully!");
  };

  const handleMessage = () => {
    toast("Message sent to " + trainer.name);
  };

  return (
    <div className="flex flex-col">
      {/* Header with Logo */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center border border-white/15">
            <Hexagon className="w-5 h-5 text-white" strokeWidth={1.2} />
          </div>
          <div>
            <h1 className="text-sm font-light tracking-[0.3em] text-white leading-none">
              ONYX GYM
            </h1>
            <p className="text-[9px] tracking-[0.2em] text-white/30 mt-0.5">
              Welcome back, Marcus
            </p>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
          <span className="text-xs font-medium text-white">MR</span>
        </div>
      </div>

      {/* Promo Carousel */}
      <PromoCarousel />

      {/* Upcoming Class - Now/Next */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mx-5 mt-6"
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
            Up Next
          </h2>
          <Zap className="w-3 h-3 text-white/40" />
        </div>
        <div className="border-thin border-white/10 p-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-base font-light tracking-wider text-white">
                {upcomingClass.name}
              </h3>
              <p className="text-xs text-white/50 mt-1">
                {upcomingClass.instructor}
              </p>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-white/30" />
                  <span className="text-[11px] text-white/50">
                    {upcomingClass.time}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-white/30" />
                  <span className="text-[11px] text-white/50">
                    {upcomingClass.location}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={handleCheckIn}
              disabled={checkedIn}
              className={`px-4 py-2 text-[10px] tracking-[0.2em] uppercase transition-all active:scale-95 ${checkedIn
                  ? "bg-white/10 text-white/50 cursor-default"
                  : "bg-white text-black hover:bg-white/90"
                }`}
            >
              {checkedIn ? (
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Done
                </span>
              ) : (
                "Check In"
              )}
            </button>
          </div>
          <div className="mt-3 pt-3 border-t border-white/5">
            <p className="text-[10px] text-white/30 tracking-wider">
              {upcomingClass.date} · {upcomingClass.location}
            </p>
          </div>
        </div>
      </motion.div>

      {/* PT Schedule */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mx-5 mt-6 mb-8"
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
            Your Trainer
          </h2>
          <ArrowRight className="w-3 h-3 text-white/40" />
        </div>
        <div className="border-thin border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-sm font-light text-white">AV</span>
              </div>
              <div>
                <h3 className="text-sm font-light tracking-wider text-white">
                  {trainer.name}
                </h3>
                <p className="text-[11px] text-white/40 mt-0.5">
                  {trainer.specialty}
                </p>
              </div>
            </div>
            <button
              onClick={handleMessage}
              className="w-10 h-10 flex items-center justify-center border-thin border-white/20 active:scale-95 transition-transform"
              aria-label="Message trainer"
            >
              <MessageCircle className="w-4 h-4 text-white/60" strokeWidth={1.5} />
            </button>
          </div>
          <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2">
            <Clock className="w-3 h-3 text-white/30" />
            <p className="text-[11px] text-white/40">
              Next: {trainer.nextSession}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
