import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const useProductSearch = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get('titulo') || '');
  }, [location.search]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();

    if (trimmed) {
      navigate(`/productos?titulo=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/productos');
    }
  };

  return {
    searchTerm,
    setSearchTerm,
    handleSearchSubmit,
  };
};

