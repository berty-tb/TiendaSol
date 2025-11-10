import { createContext, useContext, useEffect, useState } from 'react';
import { totalQuantity, totalPrice } from '../features/cart/cartSelectors';
import { saveCart, loadCart } from '../features/cart/cartStorage';
import { useUser } from './UserContext';

const CartContext = createContext(null);

export function CartProvider({ children, persist = true }) {
    const [items, setItems] = useState([]);
    const [isInitialized, setIsInitialized] = useState(false);
    const { user } = useUser();

    // Limpiar carrito cuando el usuario cierre sesión
    useEffect(() => {
        if (!user && isInitialized && items.length > 0) {
            console.log('Usuario cerró sesión, limpiando carrito...');
            setItems([]);
        }
    }, [user, isInitialized, items.length]);

    // Rehidratar desde localStorage al iniciar
    useEffect(() => {
        if (!persist) {
            setIsInitialized(true);
            return;
        }

        const data = loadCart();
        if (data?.items && data.items.length > 0) {
            setItems(data.items);
        }
        setIsInitialized(true);
    }, [persist]);

    // Sincronizar con localStorage cada vez que cambian los items (solo después de inicializar)
    useEffect(() => {
        if (!persist || !isInitialized) return;
        saveCart(items);
    }, [items, persist, isInitialized]);

    const addToCart = (product, quantity = 1) => {
        setItems(prevItems => {
            const idx = prevItems.findIndex(i => i.productId === product.productId);

            // Si el producto no existe, lo agregamos
            if (idx === -1) {
                return [...prevItems, { ...product, quantity }];
            }

            // Si ya existe, incrementamos la cantidad
            return prevItems.map((item, i) =>
                i === idx ? { ...item, quantity: item.quantity + quantity } : item
            );
        });
    };

    const removeFromCart = (productId) => {
        setItems(prevItems => prevItems.filter(i => i.productId !== productId));
    };

    const setQuantity = (productId, quantity) => {
        setItems(prevItems => {
            // No permitir cantidades menores a 1
            if (quantity < 1) {
                return prevItems; // No hace nada si intentan poner cantidad menor a 1
            }

            // Actualizamos la cantidad
            return prevItems.map(item =>
                item.productId === productId ? { ...item, quantity } : item
            );
        });
    };

    const clearCart = () => {
        setItems([]);
    };

    // Calcular totales
    const qty = totalQuantity(items);
    const total = totalPrice(items);

    // API pública del carrito
    const cartAPI = {
        items,
        totalQuantity: qty,
        totalPrice: total,
        addToCart,
        removeFromCart,
        clearCart,
        setQuantity,
    };

    return <CartContext.Provider value={cartAPI}>{children}</CartContext.Provider>;
}

//HOOK DE USO DEL CARRITO
export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within <CartProvider>');
    return ctx;
};
