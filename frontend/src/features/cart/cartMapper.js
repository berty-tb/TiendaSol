export function mapProductToCartItem(product) {
  return {
    productId: product._id || product.id,
    title: product.name || product.titulo,
    price: product.price || product.precio,
    thumbnail: product.thumbnailUrl || product.image || product.imagenes?.[0] || '',
    sellerId: product.seller?._id || product.vendedor,
    sellerName: product.seller?.name || product.nombreVendedor,
    quantity: 1,
  };
}

