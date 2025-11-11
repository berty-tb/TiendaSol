const KEY = 'ts_cart_v1';
const EXPIRATION_MINUTES = 30;

export const saveCart = (items) => {
    try {
        const data = { items, timestamp: new Date().toISOString() };
        localStorage.setItem(KEY, JSON.stringify(data));
    } catch (error) {
    }
};

export const loadCart = () => {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) {
            return { items: [] };
        }

        const data = JSON.parse(raw);

        // Verificar expiración (30 minutos)
        if (data.timestamp) {
            const saved = new Date(data.timestamp);
            const now = new Date();
            const minutesPassed = (now - saved) / (1000 * 60);

            if (minutesPassed > EXPIRATION_MINUTES) {
                localStorage.removeItem(KEY);
                return { items: [] };
            }
        }

        return data;
    } catch (error) {
        return { items: [] };
    }
};

export const clearCartStorage = () => {
    try {
        localStorage.removeItem(KEY);
    } catch (error) {
    }
};

