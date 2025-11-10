import styles from './ProductCard.module.css'
import { useCart } from '../../context/CartContext';
import { useState } from 'react';
import { useUser } from '../../context/UserContext';
import { ShoppingCart } from '@mui/icons-material';
import { Snackbar, Alert } from '@mui/material';
import AuthPromptModal from '../../features/cart/AuthPromptModal';
import { mapProductToCartItem } from '../../features/cart/cartMapper';

const ProductCard = ({product}) => {
  const { addToCart } = useCart();
  const { user } = useUser();
  const [openAuth, setOpenAuth] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);

  const handleAddToCart = () => {
    // Si no está logueado, mostrar modal de autenticación
    if (!user) {
      setOpenAuth(true);
      return;
    }

    // Usar el mapper para convertir el producto al formato del carrito
    const cartItem = mapProductToCartItem(product);
    addToCart(cartItem, 1);

    // Mostrar feedback visual
    setShowSnackbar(true);
  };

  const handleCloseSnackbar = () => {
    setShowSnackbar(false);
  };

  return (
      <>
        <div key={product.id} className={styles.card}>
          <div className={styles.imageWrapper}>
            <img src={product.image} alt={product.titulo} className={styles.image}/>
          </div>
          <h3 className={styles.name}>{product.titulo}</h3>
          <p className={styles.price}>{product.precio}</p>
          <div className={styles.buttonGroup}>
            <button className={styles.button}>Ver producto</button>
            <button
              className={styles.cartButton}
              onClick={handleAddToCart}
              title="Agregar al carrito"
            >
              <ShoppingCart />
            </button>
          </div>
        </div>
        <AuthPromptModal
          open={openAuth}
          onClose={() => setOpenAuth(false)}
        />

        {/* Snackbar para feedback al agregar */}
        <Snackbar
          open={showSnackbar}
          autoHideDuration={2000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity="success"
            sx={{ width: '100%' }}
          >
            {product.titulo} agregado al carrito
          </Alert>
        </Snackbar>
      </>
  )
}

export default ProductCard;
