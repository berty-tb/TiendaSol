import {useEffect, useMemo, useState} from 'react';
import {useLocation, useNavigate, useParams} from 'react-router-dom';
import Header from '../../components/header/Header';
import ProductService from '../../services/ProductService';
import styles from './ProductDetail.module.css';
import Footer from '../../components/footer/Footer';


const ProductDetail = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const productFromState = useMemo(() => location.state?.product ?? null, [location.state]);
    const [product, setProduct] = useState(productFromState);
    const [loading, setLoading] = useState(!productFromState);
    const [error, setError] = useState('');

    useEffect(() => {
        if (product) return;
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const data = await ProductService.getById(id);
                setProduct(data);
                setError('');
            } catch (err) {
                console.error('Error trayendo producto', err);
                setError('No pudimos cargar el producto');
            } finally {
                setLoading(false)
            }
        };
        fetchProduct();
    }, [id, product]);

    if (loading) return <div className={styles.center}> Cargando...</div>;
    if (error || !product) {
        return (
            <>
                <div className={styles.center}>
                    <p>{error || 'Producto no encontrado.'}</p>
                </div>
                <button onClick={() => navigate('/productos')}> Volver</button>
            </>
        );
    };

    return (
        <>
            <Header />
            <main className={styles.page}>
                <section className={styles.gallery}>
                    <img src={product.fotos?.[0]} alt={product.titulo} />
                    <div className={styles.thumbs}>
                        {product.fotos?.slice(1).map((foto, idx) => (
                        <img key={idx} src={foto} alt={`${product.titulo} ${idx + 2}`} />
                        ))}
                    </div>
                </section>

                <section className={styles.info}>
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
                    <button className={styles.cta}>Agregar al carrito</button>
                </section>
            </main>
            <Footer/>
        </>
    );
};

export default ProductDetail;