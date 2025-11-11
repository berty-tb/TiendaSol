import {useState} from "react";
import Header from "../../components/header/Header";
import ProductFilters from "../../components/ProductFilters/ProductFilters";
import {Box, CircularProgress, Typography} from "@mui/material";
import ProductCard from '../../components/productCard/ProductCard';
import styles from "./Products.module.css";
import Footer from "../../components/footer/Footer";
import {useProducts} from "../../hooks/useProducts";

const Products = () => {
  const [showFilters, setShowFilters] = useState(false);

  const {productos, loading, error, setSearchParams} = useProducts();

  const handleFilterChange = (filters) => {
    const params = new URLSearchParams();

    if (filters.titulo) params.set('titulo', filters.titulo);
    if (filters.descripcion) params.set('descripcion', filters.descripcion);
    if (filters.categoria) params.set('categoria', filters.categoria);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.sort) params.set('sort', filters.sort);

    setSearchParams(params);
    setShowFilters(false);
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
