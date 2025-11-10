//HOOK DE CONSUMO DEL CONTEXTO DE CARRITO

import { useCartContext } from '../context/CartContext';
export const useCart = () => useCartContext();
