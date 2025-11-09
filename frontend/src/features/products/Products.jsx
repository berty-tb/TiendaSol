import { useEffect, useState } from "react";
import Header from "../../components/header/Header";
import ProductService from "../../services/ProductService";
import { CircularProgress, Box, Typography } from "@mui/material";
import ProductCard from "../../components/ProductCard/ProductCard";
import styles from "./Products.module.css"

const Products = () => {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const data = await ProductService.getAll();
        setProductos(data);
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
  }, []);

  return (
    <>
      <Header />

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
          <CircularProgress />
          <Typography variant="body1" sx={{ mt: 2 }}>
            Cargando productos...
          </Typography>
        </Box>
      ) : error ? (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography color="error">{error}</Typography>
        </Box>
      ) : (
        <div className={styles.productsWrapper}>
        <div className={styles.productsContainer}>
          {productos.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </div>
      )}
    </>
  );
};

export default Products;
