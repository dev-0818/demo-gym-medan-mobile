"use client";

import { products } from "@/lib/seed-data";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Plus, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CatalogPage() {
    const { addToCart, cartCount, isLoggedIn } = useAppStore();
    const count = cartCount();
    const router = useRouter();

    useEffect(() => {
        if (!isLoggedIn) router.replace("/login");
    }, [isLoggedIn, router]);

    if (!isLoggedIn) return null;

    const handleAdd = (product: (typeof products)[0]) => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
        });
        toast.success(`${product.name} added to cart`);
    };

    return (
        <div className="flex flex-col">
            {/* Header */}
            <div className="px-5 pt-12 pb-4 flex items-center justify-between">
                <div>
                    <p className="text-[10px] tracking-[0.3em] text-white/40 uppercase">
                        Shop
                    </p>
                    <h1 className="text-lg font-light tracking-[0.15em] text-white mt-1">
                        THE VAULT
                    </h1>
                </div>
                <Link
                    href="/catalog/cart"
                    className="relative w-10 h-10 flex items-center justify-center border-thin border-white/20"
                >
                    <ShoppingBag className="w-5 h-5 text-white/60" strokeWidth={1.5} />
                    {count > 0 && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -top-1 -right-1 w-4 h-4 bg-white text-black text-[9px] flex items-center justify-center font-medium"
                        >
                            {count}
                        </motion.div>
                    )}
                </Link>
            </div>

            {/* Product Grid */}
            <div className="px-5 pb-8 grid grid-cols-2 gap-3">
                {products.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="product-card group"
                    >
                        <div className="relative overflow-hidden aspect-square bg-neutral-900">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="product-image w-full h-full object-cover"
                            />
                            <button
                                onClick={() => handleAdd(product)}
                                className="absolute bottom-2 right-2 w-8 h-8 bg-white text-black flex items-center justify-center transition-all active:scale-90"
                                aria-label={`Add ${product.name} to cart`}
                            >
                                <Plus className="w-4 h-4" strokeWidth={2} />
                            </button>
                            <div className="absolute top-2 left-2">
                                <span className="text-[9px] tracking-[0.2em] text-white/50 uppercase bg-black/60 px-2 py-0.5">
                                    {product.category}
                                </span>
                            </div>
                        </div>
                        <div className="pt-2 pb-3">
                            <h3 className="text-xs font-light tracking-wider text-white leading-tight">
                                {product.name}
                            </h3>
                            <p className="text-[10px] text-white/30 mt-0.5">
                                {product.description}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                                <span className="text-sm font-light text-white">
                                    ${product.price}
                                </span>
                                <button
                                    onClick={() => handleAdd(product)}
                                    className="text-[9px] tracking-[0.15em] text-white/60 uppercase active:text-white transition-colors"
                                >
                                    Quick Add
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
