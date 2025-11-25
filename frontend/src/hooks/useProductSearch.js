import {useEffect, useRef, useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';
import api from "../services/axios";

export const useProductSearch = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Referencias para controlar el cierre y evitar rebotes
  const wrapperRef = useRef(null);
  const skipSearch = useRef(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]); // Inicializado siempre como array vacío
  const [isOpen, setIsOpen] = useState(false);

  // 1. Sincronizar URL con el Input
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('titulo') || '';

    if (query !== searchTerm) {
      skipSearch.current = true; // Evitar que se abra la lista al cargar la página
      setSearchTerm(query);
    }
  }, [location.search]);

  // 2. Lógica de Búsqueda (API)
  useEffect(() => {
    // Si acabamos de seleccionar una opción, no buscamos de nuevo
    if (skipSearch.current) {
      skipSearch.current = false;
      return;
    }

    // Si el input está vacío, limpiamos y cerramos
    if (!searchTerm.trim()) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    const abortCtrl = new AbortController();

    const delay = setTimeout(async () => {
      try {
        const res = await api.get(
            `/productos/sugerencias?q=${encodeURIComponent(searchTerm)}`,
            {signal: abortCtrl.signal}
        );

        // --- DEBUG: MIRA ESTO EN LA CONSOLA ---
        console.log("🔍 Respuesta API Sugerencias:", res);
        // --------------------------------------

        // Lógica defensiva para evitar el 'undefined'
        let data = [];

        // Caso 1: Axios devuelve la data directa en res.data (Estándar)
        if (Array.isArray(res.data)) {
          data = res.data;
        }
        // Caso 2: El backend devuelve un objeto { products: [...] } o { data: [...] }
        else if (res.data && Array.isArray(res.data.products)) {
          data = res.data.products;
        } else if (res.data && Array.isArray(res.data.data)) {
          data = res.data.data;
        }

        if (data.length > 0) {
          setSuggestions(data);
          setIsOpen(true);
        } else {
          setSuggestions([]);
          setIsOpen(false);
        }

      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          console.error("❌ Error buscando productos:", err);
          setSuggestions([]); // En caso de error, limpiamos para evitar crashes
        }
      }
    }, 300);

    return () => {
      abortCtrl.abort();
      clearTimeout(delay);
    };
  }, [searchTerm]);

  // 3. Cerrar al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    setIsOpen(false);
    skipSearch.current = true;

    if (trimmed) {
      navigate(`/productos?titulo=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/productos');
    }
  };

  const selectSuggestion = (name) => {
    skipSearch.current = true; // Importante: bloquea la búsqueda automática
    setSearchTerm(name);
    setIsOpen(false);
    navigate(`/productos?titulo=${encodeURIComponent(name)}`);
  };

  return {
    searchTerm,
    setSearchTerm,
    handleSearchSubmit,
    suggestions, // Ahora garantizamos que nunca es undefined
    isOpen,
    selectSuggestion,
    setIsOpen,
    wrapperRef
  };
};