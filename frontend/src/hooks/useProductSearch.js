import {useEffect, useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';
import api from "../services/axios";

export const useProductSearch = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get('titulo') || '');
  }, [location.search]);

  useEffect(() => {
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

        setSuggestions(res.data);
        setIsOpen(true);

      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          console.error(err);
        }
      }
    }, 300);

    return () => {
      abortCtrl.abort();
      clearTimeout(delay);
    };
  }, [searchTerm]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();

    if (trimmed) {
      navigate(`/productos?titulo=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/productos');
    }

    setIsOpen(false);
  };

  const selectSuggestion = (name) => {
    setSearchTerm(name);
    navigate(`/productos?titulo=${encodeURIComponent(name)}`);
    setIsOpen(false);
  };

  return {
    searchTerm,
    setSearchTerm,
    handleSearchSubmit,
    suggestions,
    isOpen,
    selectSuggestion
  };
};
