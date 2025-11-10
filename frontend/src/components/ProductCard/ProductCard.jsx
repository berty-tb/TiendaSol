import {useNavigate} from 'react-router-dom';
import styles from './ProductCard.module.css'

const ProductCard = ({product}) => {
  const navigate = useNavigate();
  
  // Función para obtener URL de imagen
  const getImageUrl = () => {
    if (!product.fotos || product.fotos.length === 0) {
      return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80';
    }
    
    let url = product.fotos[0];
    
    
    if (url.includes('unsplash.com')) {
      try {
        const urlParts = url.split('/');
        const photoId = urlParts[urlParts.length - 1].split('?')[0];
        return `https://images.unsplash.com/photo-${photoId}?w=400&q=80`;
      } catch (error) {
        console.error('Error procesando URL de Unsplash:', error);
        return url;
      }
    }
    
    return url;
  }
  
  const imageSrc = getImageUrl();

  const precioFormateado = `${product.moneda || 'Peso'} ${product.precio?.toLocaleString('es-AR') || '0'}`;

  const nombreVendedorRaw = product?.vendedorNombre
    ?? product?.nombreVendedor
    ?? (typeof product?.vendedor === 'object' ? product.vendedor?.nombre : null);

  const nombreVendedor = nombreVendedorRaw
    ? String(nombreVendedorRaw)
    : 'Vendedor no disponible';
    
  const titulo = product.titulo;
  const productId = product.id || product._id;

  const handleViewProduct = () => {
    if (!productId) {
      return;
    }
    navigate(`/productos/${productId}`, {state: {product}});
  };

  return (
      <div key={productId} className={styles.card}>
        <div className={styles.imageWrapper}>
          <img 
            src={imageSrc} 
            alt={product.titulo} 
            className={styles.image}
            onError={(e) => {
              console.log('Error cargando imagen:', imageSrc);
              e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';
            }}
          />
        </div>
        
        <div className={styles.content}>
          <p className={styles.vendor}>{nombreVendedor}</p>
          <h2 className={styles.name}>{titulo}</h2>
          <p className={styles.price}>{precioFormateado}</p>
        </div>
        
        <button className={styles.button} onClick={handleViewProduct}>
          Ver producto
        </button>
      </div>
  )
}

export default ProductCard;
