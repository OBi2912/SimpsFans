import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
    persist(
        (set) => ({
            // --- Shopping Cart State ---
            cart: [],
            addToCart: (item) =>
                set((state) => {
                    const existingItem = state.cart.find((i) => i.id === item.id);
                    if (existingItem) {
                        return {
                            cart: state.cart.map((i) =>
                                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                            ),
                        };
                    }
                    return { cart: [...state.cart, { ...item, quantity: 1 }] };
                }),
            removeFromCart: (itemId) =>
                set((state) => ({
                    cart: state.cart.filter((i) => i.id !== itemId),
                })),
            updateQuantity: (itemId, amount) =>
                set((state) => {
                    const existing = state.cart.find((i) => i.id === itemId);
                    if (!existing) return {};
                    const newQuantity = existing.quantity + amount;
                    // If quantity drops to 0 or below, remove the item from cart
                    if (newQuantity <= 0) {
                        return { cart: state.cart.filter((i) => i.id !== itemId) };
                    }
                    return {
                        cart: state.cart.map((i) => (i.id === itemId ? { ...i, quantity: newQuantity } : i)),
                    };
                }),
            clearCart: () => set({ cart: [] }),

            // --- Language State ---
            language: 'en', // 'en' or 'es'
            toggleLanguage: () =>
                set((state) => ({
                    language: state.language === 'en' ? 'es' : 'en',
                })),
        }),
        {
            name: 'simpsons-fan-storage', // name of item in the storage (must be unique)
        }
    )
);
