const KEY = 'ts_cart_v1';
const EXPIRATION_MINUTES = 30;

export const saveCart = (items) => {
    try {
        const data = { items, timestamp: new Date().toISOString() };
        localStorage.setItem(KEY, JSON.stringify(data));
        console.log('✅ Carrito guardado en localStorage:', items.length, 'items');
    } catch (error) {
        console.error('❌ Error guardando carrito:', error);
    }
};

export const loadCart = () => {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) {
            console.log('ℹ️ No hay carrito guardado en localStorage');
            return { items: [] };
        }

        const data = JSON.parse(raw);

        // Verificar expiración (30 minutos)
        if (data.timestamp) {
            const saved = new Date(data.timestamp);
            const now = new Date();
            const minutesPassed = (now - saved) / (1000 * 60);

            if (minutesPassed > EXPIRATION_MINUTES) {
                console.log('Carrito expirado (más de 30 minutos), limpiando...');
                localStorage.removeItem(KEY);
                return { items: [] };
            }
        }

        console.log('✅ Carrito cargado desde localStorage:', data.items?.length || 0, 'items');
        return data;
    } catch (error) {
        console.error('❌ Error cargando carrito:', error);
        return { items: [] };
    }
};

export const clearCartStorage = () => {
    try {
        localStorage.removeItem(KEY);
        console.log('Carrito eliminado del localStorage');
    } catch (error) {
        console.error('❌ Error limpiando carrito:', error);
    }
};

