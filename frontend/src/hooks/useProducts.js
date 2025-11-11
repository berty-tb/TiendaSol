import {useEffect, useState} from "react";
import ProductService from "../services/ProductService";
import {useSearchParams} from "react-router-dom";

export const useProducts = () => {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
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
        const productosArray = Array.isArray(data) ? data : data.items || [];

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

  return {productos, loading, error, setSearchParams};
}