const KEY = 'ts_cart_v1';

export const saveCart = (items) => {
    try {
        const data = { items, timestamp: new Date().toISOString() };
        localStorage.setItem(KEY, JSON.stringify(data));
        console.log('Carrito guardado en localStorage:', items.length, 'items');
    } catch (error) {
        console.error('Error guardando carrito:', error);
    }
};

export const loadCart = () => {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) {
            console.log('No hay carrito guardado en localStorage');
            return { items: [] };
        }

        const data = JSON.parse(raw);
        console.log('Carrito cargado desde localStorage:', data.items?.length || 0, 'items');
        return data;
    } catch (error) {
        console.error('Error cargando carrito:', error);
        return { items: [] };
    }
};
