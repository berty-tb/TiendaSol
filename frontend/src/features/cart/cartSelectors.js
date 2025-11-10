export const totalQuantity = (items) =>
    items.reduce((acc, it) => acc + it.quantity, 0);

export const totalPrice = (items) =>
    items.reduce((acc, it) => acc + it.quantity * it.price, 0);
