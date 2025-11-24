function parsePrice(price) {
  if (typeof price === 'number') return price;
  if (!price) return 0;

  const cleaned = String(price)
      .replace(/[$\s]/g, '')  // Elimina $ y espacios
      .replace(/\./g, '');     // Elimina puntos (separadores de miles)

  return parseFloat(cleaned) || 0;
}

export function mapProductToCartItem(product) {
  return {
    productId: product._id || product.id,
    title: product.titulo,
    price: parsePrice(product.precio),
    thumbnail: product.fotos?.[0] || '',
    sellerId: product.vendedor,
    sellerName: product.vendedorNombre,
    quantity: 1,
  };
}

