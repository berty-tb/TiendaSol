import styles from './ProductCard.module.css';
import {useCart} from '../../context/CartContext';
import {useState} from 'react';
import {useUser} from '../../context/UserContext';
import {ShoppingCart} from '@mui/icons-material';
import {Alert, Snackbar} from '@mui/material';
import AuthPromptModal from '../../features/cart/AuthPromptModal';
import {mapProductToCartItem} from '../../features/cart/cartMapper';
import {useNavigate} from 'react-router-dom';

const ProductCard = ({product}) => {
    const {addToCart} = useCart();
    const {user} = useUser();
    const [openAuth, setOpenAuth] = useState(false);
    const [showSnackbar, setShowSnackbar] = useState(false);
    const navigate = useNavigate();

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
    };

    const imageSrc = getImageUrl();

    const precioFormateado = `${product.moneda || 'Peso'} ${
        product.precio?.toLocaleString('es-AR') || '0'
    }`;

    const nombreVendedorRaw =
        product?.vendedorNombre ??
        product?.nombreVendedor ??
        (typeof product?.vendedor === 'object' ? product.vendedor?.nombre : null);

    const nombreVendedor = nombreVendedorRaw
        ? String(nombreVendedorRaw)
        : 'Vendedor no disponible';

    const titulo = product.titulo;
    const productId = product.id || product._id;

    const handleViewProduct = () => {
        if (!productId) return;
        navigate(`/productos/${productId}`, {state: {product}});
    };

    const handleViewVendedor = (e) => {
        e.stopPropagation(); // Evitar que se active el click de la card
        const vendedorId = product.vendedor || product._vendedor;
        if (vendedorId) {
            navigate(`/vendedor/${vendedorId}`);
        }
    };

    const handleAddToCart = (e) => {
        e.stopPropagation();
        if (!user) {
            setOpenAuth(true);
            return;
        }

        const cartItem = mapProductToCartItem(product);
        addToCart(cartItem, 1);
        setShowSnackbar(true);
    };

    const handleCloseSnackbar = () => {
        setShowSnackbar(false);
    };

    return (
        <>
            <div key={productId} className={styles.card} onClick={handleViewProduct}>
                <div className={styles.imageWrapper}>
                    <img
                        src={imageSrc}
                        alt={product.titulo}
                        className={styles.image}
                        onError={(e) => {
                            console.log('Error cargando imagen:', imageSrc);
                            e.target.src =
                                'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';
                        }}
                    />
                </div>

                <div className={styles.content}>
                    <p className={styles.vendor} onClick={handleViewVendedor}>
                        {nombreVendedor}
                    </p>
                    <h2 className={styles.name}>{titulo}</h2>
                    <p className={styles.price}>{precioFormateado}</p>
                </div>

                <div className={styles.buttonGroup}>
                    <button className={styles.button}>
                        Ver producto
                    </button>

                    <button
                        className={styles.cartButton}
                        onClick={handleAddToCart}
                        title="Agregar al carrito"
                    >
                        <ShoppingCart/>
                    </button>
                </div>
            </div>

            {/* Modal de autenticación */}
            <AuthPromptModal open={openAuth} onClose={() => setOpenAuth(false)}/>

            {/* Snackbar para feedback */}
            <Snackbar
                open={showSnackbar}
                autoHideDuration={2000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
            >
                <Alert
                    onClose={handleCloseSnackbar}
                    severity="success"
                    sx={{width: '100%'}}
                >
                    {product.titulo} agregado al carrito
                </Alert>
            </Snackbar>
        </>
    );
};

export default ProductCard;

