import axios from 'axios';

export const createOrder = async ({ items, address }) => {
    const payload = {
        items: items.map(it => ({
            productId: it.productId,
            quantity: it.quantity,
            unitPrice: it.price,
        })),
        deliveryAddress: address ?? "Dirección hardcodeada - Entrega 2",
    };
    return axios.post('/api/orders', payload);
};
