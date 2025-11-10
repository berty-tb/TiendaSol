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
    title: product.name || product.titulo,
    price: parsePrice(product.price || product.precio),
    thumbnail: product.thumbnailUrl || product.image || product.imagenes?.[0] || '',
    sellerId: product.seller?._id || product.vendedor,
    sellerName: product.seller?.name || product.nombreVendedor,
    quantity: 1,
  };
}

