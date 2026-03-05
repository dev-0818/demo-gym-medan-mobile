"use client";

import { useState } from "react";
import { userProfile } from "@/lib/seed-data";
import { motion } from "framer-motion";
import { ArrowLeft, Edit3, Save } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function EmergencyContactPage() {
    const [editing, setEditing] = useState(false);
    const [contact, setContact] = useState(userProfile.emergencyContact);

    const handleSave = () => {
        setEditing(false);
        toast.success("Emergency contact updated");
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
                <div className="flex-1">
                    <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Safety</p>
                    <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">EMERGENCY</h1>
                </div>
                <button
                    onClick={() => editing ? handleSave() : setEditing(true)}
                    className="w-10 h-10 flex items-center justify-center border-thin border-white/20 active:scale-95 transition-transform"
                >
                    {editing ? (
                        <Save className="w-4 h-4 text-white/60" strokeWidth={1.5} />
                    ) : (
                        <Edit3 className="w-4 h-4 text-white/60" strokeWidth={1.5} />
                    )}
                </button>
            </div>

            <div className="px-5 py-6 space-y-5">
                <div>
                    <label className="text-[9px] tracking-[0.2em] text-white/30 uppercase block mb-2">Contact Name</label>
                    {editing ? (
                        <input
                            type="text"
                            value={contact.name}
                            onChange={(e) => setContact({ ...contact, name: e.target.value })}
                            className="w-full bg-transparent border-thin border-white/15 px-4 py-3 text-xs text-white focus:border-white/40 outline-none transition-colors"
                        />
                    ) : (
                        <p className="text-sm text-white/70 tracking-wider py-3">{contact.name}</p>
                    )}
                </div>

                <div>
                    <label className="text-[9px] tracking-[0.2em] text-white/30 uppercase block mb-2">Phone Number</label>
                    {editing ? (
                        <input
                            type="tel"
                            value={contact.phone}
                            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                            className="w-full bg-transparent border-thin border-white/15 px-4 py-3 text-xs text-white focus:border-white/40 outline-none transition-colors"
                        />
                    ) : (
                        <p className="text-sm text-white/70 tracking-wider py-3">{contact.phone}</p>
                    )}
                </div>

                <div>
                    <label className="text-[9px] tracking-[0.2em] text-white/30 uppercase block mb-2">Relationship</label>
                    {editing ? (
                        <input
                            type="text"
                            value={contact.relation}
                            onChange={(e) => setContact({ ...contact, relation: e.target.value })}
                            className="w-full bg-transparent border-thin border-white/15 px-4 py-3 text-xs text-white focus:border-white/40 outline-none transition-colors"
                        />
                    ) : (
                        <p className="text-sm text-white/70 tracking-wider py-3">{contact.relation}</p>
                    )}
                </div>

                {editing && (
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        onClick={handleSave}
                        className="w-full py-3.5 bg-white text-black text-[11px] tracking-[0.2em] uppercase font-medium active:scale-[0.98] transition-transform"
                    >
                        Save Contact
                    </motion.button>
                )}
            </div>
        </motion.div>
    );
}
