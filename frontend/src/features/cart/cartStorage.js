const KEY = 'ts_cart_v1';

export const saveCart = (items) => {
    try { localStorage.setItem(KEY, JSON.stringify({ items })); } catch {}
};

export const loadCart = () => {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : { items: [] };
    } catch { return { items: [] }; }
};
