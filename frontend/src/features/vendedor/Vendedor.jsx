import {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import ProductCard from '../../components/productCard/ProductCard';
import ProductService from '../../services/ProductService';
import VendedorFilters from '../../components/vendedorFilters/VendedorFilters';
import {Box, Typography} from '@mui/material';
import styles from './Vendedor.module.css';

const Vendedor = () => {
    const {vendedorId} = useParams();
    const [productos, setProductos] = useState([]);
    const [vendedorInfo, setVendedorInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentFilters, setCurrentFilters] = useState({sort: 'price_asc'});

    useEffect(() => {
        const fetchProductosVendedor = async () => {
            setLoading(true);
            try {
                const filters = {
                    vendedorId: vendedorId,
                    ...currentFilters
                };

                const data = await ProductService.getAllWithFilters(filters);
                const productosArray = Array.isArray(data) ? data : data.items || [];

                setProductos(productosArray);

                // Obtener info del vendedor del primer producto
                if (productosArray.length > 0) {
                    setVendedorInfo({
                        nombre: productosArray[0].vendedorNombre || 'Vendedor',
                        email: productosArray[0].vendedorEmail || null
                    });
                }

                setError('');
            } catch (err) {
                console.error('Error al obtener productos del vendedor:', err);
                setError('Error al cargar los productos del vendedor');
            } finally {
                setLoading(false);
            }
        };

        if (vendedorId) {
            fetchProductosVendedor();
        }
    }, [vendedorId, currentFilters]);

    const handleFilterChange = (filters) => {
        setCurrentFilters(filters);
    };

    if (loading) {
        return (
            <>
                <Header />
                <div className={styles.container}>
                    <p className={styles.loading}>Cargando productos del vendedor...</p>
                </div>
                <Footer />
            </>
        );
    }

    if (error) {
        return (
            <>
                <Header />
                <div className={styles.container}>
                    <Box sx={{textAlign: 'center', mt: 4}}>
                        <Typography color="error">{error}</Typography>
                    </Box>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />

            {/* Banner del Vendedor - Tipo SubNav */}
            <div className={styles.vendedorBanner}>
                <div className={styles.bannerContent}>
                    <div className={styles.vendedorInfo}>
                        <h1 className={styles.vendedorNombre}>
                            {vendedorInfo?.nombre || 'Vendedor'}
                        </h1>
                        {vendedorInfo?.email && (
                            <p className={styles.vendedorEmail}>{vendedorInfo.email}</p>
                        )}
                    </div>
                    <div className={styles.vendedorStats}>
                        <div className={styles.productosCount}>
                            {productos.length} {productos.length === 1 ? 'producto' : 'productos'}
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.container}>
                <div className={styles.contentGrid}>
                    {/* Columna 1: Filtros (Izquierda) */}
                    <div className={styles.filtersColumn}>
                        <VendedorFilters onFilterChange={handleFilterChange} />
                    </div>

                    {/* Columna 2: Productos (Centrados) */}
                    <div className={styles.productsColumn}>
                        {productos.length === 0 ? (
                            <Box sx={{textAlign: 'center', mt: 4}}>
                                <Typography variant="h6" color="text.secondary">
                                    Este vendedor no tiene productos disponibles
                                </Typography>
                            </Box>
                        ) : (
                            <div className={styles.productosGrid}>
                                {productos.map((producto) => (
                                    <ProductCard key={producto.id || producto._id} product={producto} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Vendedor;

