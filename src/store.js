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
                set((state) => ({
                    cart: state.cart.map((i) => {
                        if (i.id === itemId) {
                            const newQuantity = i.quantity + amount;
                            return newQuantity > 0 ? { ...i, quantity: newQuantity } : i;
                        }
                        return i;
                    }),
                })),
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
