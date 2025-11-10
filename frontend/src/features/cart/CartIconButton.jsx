import { useState } from 'react';
import { IconButton, Badge } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useUser } from '../../context/UserContext';
import CartModal from './CartModal';
import AuthPromptModal from './AuthPromptModal';

export default function CartIconButton({ className }) {
  const { totalQuantity } = useCart();
  const { user } = useUser();
  const [openCart, setOpenCart] = useState(false);
  const [openAuth, setOpenAuth] = useState(false);
  const navigate = useNavigate();

  const handleOpen = () => {
    if (!user) {
      setOpenAuth(true);
      return;
    }
    setOpenCart(true);
  };

  const handleCloseCart = () => setOpenCart(false);
  const handleCloseAuth = () => setOpenAuth(false);

  const handleCheckout = () => {
    handleCloseCart();
    navigate('/checkout/direcciones');
  };

  return (
      <>
        <IconButton
            aria-label="carrito de compras"
            className={className}
            onClick={handleOpen}
        >
          <Badge
              badgeContent={totalQuantity}
              color="primary"
              sx={{
                '& .MuiBadge-badge': {
                  backgroundColor: 'var(--color-accent)',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '0.7rem',
                }
              }}
          >
            <ShoppingCart />
          </Badge>
        </IconButton>
        <CartModal
            open={openCart}
            onClose={handleCloseCart}
            onCheckout={handleCheckout}
        />
        <AuthPromptModal
            open={openAuth}
            onClose={handleCloseAuth}
        />
      </>
  );
}

