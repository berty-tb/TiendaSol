import {useEffect, useState} from 'react';
import {useLocation, useNavigate, useParams} from 'react-router-dom';
import Header from '../../components/header/Header';
import ProductService from '../../services/ProductService';
import {useCart} from '../../context/CartContext';
import {useUser} from '../../context/UserContext';
import {mapProductToCartItem} from '../cart/cartMapper';
import AuthPromptModal from '../cart/AuthPromptModal';
import {Alert, Snackbar} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import styles from './ProductDetail.module.css';
import Footer from '../../components/footer/Footer';


const ProductDetail = () => {
  const {id} = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const {addToCart} = useCart();
  const {user} = useUser();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openAuth, setOpenAuth] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);

  const handleGoBack = () => {
    navigate('/productos');
  };

  useEffect(() => {
    const productFromState = location.state?.product;

        if (productFromState) {
            setProduct(productFromState);
            setLoading(false);
        } else {
            const fetchProduct = async () => {
                setLoading(true);
                try {
                    const data = await ProductService.getById(id);
                    setProduct(data);
                    setError('');
                } catch (err) {
                    setError('No pudimos cargar el producto');
                } finally {
                    setLoading(false);
                }
            };
            fetchProduct();
        }
    }, [id, location.state]);

  const handleAddToCart = () => {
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

  if (loading) return (
      <>
        <Header/>
        <div className={styles.center}>Cargando producto...</div>
        <Footer/>
      </>
  );

  if (error || !product) {
    return (
        <>
          <div className={styles.center}>
            <p>{error || 'Producto no encontrado.'}</p>
            <div className={styles.backRow}>
              <button
                  type="button"
                  className={styles.backButton}
                  onClick={handleGoBack}
                  aria-label="Volver al listado de productos"
              >
                <ArrowBackIcon/>
              </button>
            </div>
          </div>
        </>
    );
  }

  return (
      <>
        <Header/>
        <main className={styles.page}>
          <section className={styles.gallery}>
            <img src={product.fotos?.[0]} alt={product.titulo}/>
            <div className={styles.thumbs}>
              {product.fotos?.slice(1).map((foto, idx) => (
                  <img key={idx} src={foto} alt={`${product.titulo} ${idx + 2}`}/>
              ))}
            </div>
          </section>

          <section className={styles.info}>
            <div className={styles.backRow}>
              <button
                  type="button"
                  className={styles.backButton}
                  onClick={handleGoBack}
                  aria-label="Volver al listado de productos"
              >
                <ArrowBackIcon/>
              </button>
            </div>
            <p className={styles.vendor}>{product.vendedorNombre ?? 'Vendedor sin nombre'}</p>
            <h1 className={styles.title}>{product.titulo}</h1>
            <p className={styles.price}>
              {(product.moneda || 'ARS')}{' '}
              {product.precio?.toLocaleString('es-AR')}
            </p>
            <p className={styles.description}>{product.descripcion}</p>
            <ul className={styles.meta}>
              <li><strong>Stock:</strong> {product.stock}</li>
              <li><strong>Categorías:</strong> {product.categorias?.join(', ') || 'Sin categorías'}</li>
            </ul>
            <button className={styles.cta} onClick={handleAddToCart}>
              Agregar al carrito
            </button>
          </section>
        </main>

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

        <Footer/>
      </>
  );
};

export default ProductDetail;