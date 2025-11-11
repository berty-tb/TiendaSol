import {useEffect, useState} from "react";
import {useSearchParams} from "react-router-dom";
import Header from "../../components/header/Header";
import ProductService from "../../services/ProductService";
import ProductFilters from "../../components/ProductFilters/ProductFilters";
import {Box, CircularProgress, Typography} from "@mui/material";
import ProductCard from '../../components/productCard/ProductCard';
import styles from "./Products.module.css";
import Footer from "../../components/footer/Footer";

const Products = () => {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const fetchProductos = async () => {
      setLoading(true);
      try {
        const filters = {
          titulo: searchParams.get('titulo') || '',
          descripcion: searchParams.get('descripcion') || '',
          categoria: searchParams.get('categoria') || '',
          minPrice: searchParams.get('minPrice') || '',
          maxPrice: searchParams.get('maxPrice') || '',
          sort: searchParams.get('sort') || 'price_asc'
        };

        const data = await ProductService.getAllWithFilters(filters);

        console.log('Respuesta del backend:', data); // DEBUG

        const productosArray = Array.isArray(data) ? data : data.items || [];

        console.log('Array de productos:', productosArray); // DEBUG

        setProductos(productosArray);
        setError("");
      } catch (err) {
        setError(
            err.response?.data?.message ||
            "Error al intentar obtener los productos"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, [searchParams]);

  const handleFilterChange = (filters) => {
    const params = new URLSearchParams();

    if (filters.titulo) params.set('titulo', filters.titulo);
    if (filters.descripcion) params.set('descripcion', filters.descripcion);
    if (filters.categoria) params.set('categoria', filters.categoria);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.sort) params.set('sort', filters.sort);

    setSearchParams(params);
    setShowFilters(false); // Cerrar filtros al aplicar
  };

  return (
      <>
        <Header/>

        <div className={styles.pageContainer}>
          <ProductFilters
              onFilterChange={handleFilterChange}
              isOpen={showFilters}
              onToggle={() => setShowFilters(!showFilters)}
          />

          {loading ? (
              <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "60vh",
                  }}
              >
                <CircularProgress/>
                <Typography variant="body1" sx={{mt: 2}}>
                  Cargando productos...
                </Typography>
              </Box>
          ) : error ? (
              <Box sx={{textAlign: "center", mt: 4}}>
                <Typography color="error">{error}</Typography>
              </Box>
          ) : productos.length === 0 ? (
              <Box sx={{textAlign: "center", mt: 70}}>
                <Typography variant="h6" color="text.secondary">
                  No se encontraron productos con los filtros aplicados
                </Typography>
              </Box>
          ) : (
              <div className={styles.productsWrapper}>
                <div className={styles.productsContainer}>
                  {productos.map((p) => (
                      <ProductCard key={p.id || p._id} product={p}/>
                  ))}
                </div>
              </div>
          )}
        </div>
        <Footer/>
      </>
  );
};

export default Products;
