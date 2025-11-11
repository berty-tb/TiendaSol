import { useState } from 'react';
import { IconButton, Badge } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useCart } from '../../context/CartContext';
import { useUser } from '../../context/UserContext';
import CartModal from './CartModal';
import AuthPromptModal from './AuthPromptModal';
import {useNavigate} from "react-router-dom";

export default function CartIconButton({ className }) {
    const { totalQuantity } = useCart();
    const { user } = useUser();
    const [openCart, setOpenCart] = useState(false);
    const [openAuth, setOpenAuth] = useState(false);
    const navigate = useNavigate();

    const handleOpen = () => {
        // Si no está logueado, mostrar modal de autenticación
        if (!user) {
            setOpenAuth(true);
            return;
        }
        setOpenCart(true);
    };

    const handleCloseCart = () => setOpenCart(false);
    const handleCloseAuth = () => setOpenAuth(false);

    const handleCheckout = () => {
      setOpenCart(false);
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

