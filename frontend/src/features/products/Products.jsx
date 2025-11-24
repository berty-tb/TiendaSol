import {useEffect, useState} from "react";
import Header from "../../components/header/Header";
import {Box, Typography} from "@mui/material";
import ProductCard from '../../components/productCard/ProductCard';
import VendedorFilters from '../../components/vendedorFilters/VendedorFilters';
import Pagination from '../../components/pagination/Pagination';
import ProductService from '../../services/ProductService';
import styles from "./Products.module.css";
import Footer from "../../components/footer/Footer";

const Products = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentFilters, setCurrentFilters] = useState({sort: 'price_asc'});

  // Estados de paginado
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize] = useState(12); // 12 productos por página

  useEffect(() => {
    const fetchProductos = async () => {
      setLoading(true);
      try {
        const filters = {
          page: currentPage,
          size: pageSize,
          ...currentFilters
        };

        const data = await ProductService.getAllWithFilters(filters);
        //console.log('📦 Datos del backend:', data);
        const productosArray = Array.isArray(data) ? data : data.items || [];
        //console.log('📊 Productos recibidos:', productosArray.length);

        setProductos(productosArray);

        // Actualizar info de paginado si viene del backend
        if (data.totalPages) {
          setTotalPages(data.totalPages);
        } else if (data.total && data.size) {
          // Calcular totalPages desde total y size
          setTotalPages(Math.ceil(data.total / data.size));
        } else {
          setTotalPages(1);
        }

        setError('');
      } catch (err) {
        //console.error('Error al cargar productos:', err);
        setError('Error al cargar los productos');
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, [currentFilters, currentPage, pageSize]);

  const handleFilterChange = (filters) => {
    setCurrentFilters(filters);
    setCurrentPage(1); // Resetear a la primera página cuando cambian los filtros
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll suave al top
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className={styles.container}>
          <p className={styles.loading}>Cargando productos...</p>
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

      <div className={styles.container}>
        <div className={styles.contentGrid}>
          {/* Columna 1: Filtros (Izquierda) */}
          <div className={styles.filtersColumn}>
            <VendedorFilters onFilterChange={handleFilterChange} />
          </div>

          {/* Columna 2: Productos (Centro) */}
          <div className={styles.productsColumn}>
            {productos.length === 0 ? (
              <Box sx={{textAlign: 'center', mt: 4}}>
                <Typography variant="h6" color="text.secondary">
                  No se encontraron productos con los filtros aplicados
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

        {/* Paginación - Abajo de todo */}
        {productos.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </div>
      <Footer />
    </>
  );
};

export default Products;
