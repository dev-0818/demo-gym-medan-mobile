"use client";

import { create } from "zustand";

interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

interface AppState {
    // Auth
    isLoggedIn: boolean;
    login: (email: string, password: string) => boolean;
    logout: () => void;

    // Cart
    cart: CartItem[];
    addToCart: (item: Omit<CartItem, "quantity">) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    cartTotal: () => number;
    cartCount: () => number;

    // Booked Classes
    bookedClasses: Set<string>;
    toggleBookClass: (classId: string) => boolean;

    // Check-in
    checkedIn: boolean;
    setCheckedIn: (v: boolean) => void;

    // Scan overlay
    scanOpen: boolean;
    setScanOpen: (v: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
    // Auth
    isLoggedIn: false,
    login: (email: string, password: string) => {
        // Dummy validation: any non-empty email/password works
        if (email && password) {
            set({ isLoggedIn: true });
            return true;
        }
        return false;
    },
    logout: () => set({ isLoggedIn: false, checkedIn: false, cart: [], bookedClasses: new Set(["c1"]) }),

    // Cart
    cart: [],
    addToCart: (item) =>
        set((state) => {
            const existing = state.cart.find((i) => i.id === item.id);
            if (existing) {
                return {
                    cart: state.cart.map((i) =>
                        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                    ),
                };
            }
            return { cart: [...state.cart, { ...item, quantity: 1 }] };
        }),
    removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((i) => i.id !== id) })),
    updateQuantity: (id, quantity) =>
        set((state) => ({
            cart:
                quantity <= 0
                    ? state.cart.filter((i) => i.id !== id)
                    : state.cart.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })),
    clearCart: () => set({ cart: [] }),
    cartTotal: () => get().cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
    cartCount: () => get().cart.reduce((sum, i) => sum + i.quantity, 0),

    // Booked Classes
    bookedClasses: new Set(["c1"]),
    toggleBookClass: (classId) => {
        const current = new Set(get().bookedClasses);
        const wasBooked = current.has(classId);
        if (wasBooked) {
            current.delete(classId);
        } else {
            current.add(classId);
        }
        set({ bookedClasses: current });
        return !wasBooked;
    },

    // Check-in
    checkedIn: false,
    setCheckedIn: (v) => set({ checkedIn: v }),

    // Scan overlay
    scanOpen: false,
    setScanOpen: (v) => set({ scanOpen: v }),
}));
