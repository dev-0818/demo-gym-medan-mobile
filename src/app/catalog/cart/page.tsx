"use client";

import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function CartPage() {
    const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } =
        useAppStore();
    const total = cartTotal();

    const handleCheckout = () => {
        clearCart();
        toast.success("Order placed successfully!");
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col min-h-screen"
        >
            {/* Header */}
            <div className="px-5 pt-12 pb-4 flex items-center gap-4">
                <Link
                    href="/catalog"
                    className="w-10 h-10 flex items-center justify-center border-thin border-white/20"
                >
                    <ArrowLeft className="w-4 h-4 text-white/60" strokeWidth={1.5} />
                </Link>
                <div>
                    <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
                        Review
                    </p>
                    <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">
                        YOUR CART
                    </h1>
                </div>
            </div>

            {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center px-5">
                    <p className="text-white/30 text-xs tracking-[0.2em] uppercase">
                        Your cart is empty
                    </p>
                    <Link
                        href="/catalog"
                        className="mt-4 px-6 py-2 border-thin border-white/20 text-[10px] tracking-[0.2em] text-white/60 uppercase hover:text-white transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <>
                    {/* Cart Items */}
                    <div className="flex-1 px-5 py-4 space-y-4">
                        {cart.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="flex gap-4 border-thin border-white/10 p-3"
                            >
                                <div className="w-20 h-20 bg-neutral-900 overflow-hidden flex-shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-xs font-light tracking-wider text-white">
                                            {item.name}
                                        </h3>
                                        <p className="text-sm font-light text-white/60 mt-0.5">
                                            ${item.price}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity - 1)
                                                }
                                                className="w-6 h-6 flex items-center justify-center border-thin border-white/20"
                                            >
                                                <Minus className="w-3 h-3 text-white/60" />
                                            </button>
                                            <span className="text-xs text-white w-4 text-center">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.id, item.quantity + 1)
                                                }
                                                className="w-6 h-6 flex items-center justify-center border-thin border-white/20"
                                            >
                                                <Plus className="w-3 h-3 text-white/60" />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => {
                                                removeFromCart(item.id);
                                                toast("Removed from cart");
                                            }}
                                            className="p-1"
                                        >
                                            <Trash2 className="w-3.5 h-3.5 text-white/30 hover:text-red-400 transition-colors" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Checkout Footer */}
                    <div className="px-5 py-6 border-t border-white/10">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase">
                                Total
                            </span>
                            <span className="text-lg font-light text-white">${total}</span>
                        </div>
                        <button
                            onClick={handleCheckout}
                            className="w-full py-3.5 bg-white text-black text-[11px] tracking-[0.2em] uppercase font-medium active:scale-[0.98] transition-transform"
                        >
                            Place Order
                        </button>
                    </div>
                </>
            )}
        </motion.div>
    );
}
