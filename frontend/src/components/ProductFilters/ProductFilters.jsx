import { useState } from 'react';
import styles from './ProductFilters.module.css';
import { TextField, Select, MenuItem, InputLabel, FormControl, Button, Fab } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';

const ProductFilters = ({onFilterChange, isOpen, onToggle}) => {
    const [titulo, setTitulo] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [categoria, setCategoria] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortBy, setSortBy] = useState('');

    const handleApplyFilters = () => {
        const filters = {};
    
        if (titulo.trim()) filters.titulo = titulo.trim();
        if (descripcion.trim()) filters.descripcion = descripcion.trim();
        if (categoria.trim()) filters.categoria = categoria.trim();
        if (minPrice) filters.minPrice = minPrice;
        if (maxPrice) filters.maxPrice = maxPrice;
        if (sortBy) filters.sort = sortBy;
        
        onFilterChange(filters);
    };

    const handleClearFilters = () => {
        setTitulo('');
        setDescripcion('');
        setCategoria('');
        setMinPrice('');
        setMaxPrice('');
        setSortBy('');
        onFilterChange({ sort: 'price_asc' });
    }

    return (
        <>
            <Fab 
                color="primary" 
                aria-label="filtros"
                className={styles.filterButton}
                onClick={onToggle}
            >
                {isOpen ? <CloseIcon /> : <FilterListIcon />}
            </Fab>

            {isOpen && (
                <div className={styles.filtersOverlay} onClick={onToggle}>
                    <div className={styles.filtersContainer} onClick={(e) => e.stopPropagation()}>
                        <h3 className={styles.filtersTitle}>Filtrar productos</h3>
                        
                        <TextField 
                            label="Titulo"
                            variant="outlined"
                            size="small"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            className={styles.filterInput}
                        />

                        <TextField
                            label="Descripción"
                            variant="outlined"
                            size="small"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className={styles.filterInput}
                        />

                        <TextField
                            label="Categoría"
                            variant="outlined"
                            size="small"
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                            className={styles.filterInput}
                        />

                        <TextField
                            label="Precio mínimo"
                            variant="outlined"
                            size="small"
                            type="number"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className={styles.priceInput}
                        />

                        <TextField
                            label="Precio máximo"
                            variant="outlined"
                            size="small"
                            type="number"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className={styles.priceInput}
                        />

                        <FormControl size="small" className={styles.sortSelect}>
                            <InputLabel>Ordenar por</InputLabel>
                            <Select
                                value={sortBy}
                                label="Ordenar por"
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <MenuItem value="">Sin orden</MenuItem>
                                <MenuItem value="price_asc">Precio: Menor a Mayor</MenuItem>
                                <MenuItem value="price_desc">Precio: Mayor a Menor</MenuItem>
                                <MenuItem value="sold_desc">Más vendidos</MenuItem>
                            </Select>
                        </FormControl>

                        <div className={styles.buttons}>
                            <Button variant="contained" onClick={handleApplyFilters}>
                                Aplicar filtros
                            </Button>
                            <Button variant="outlined" onClick={handleClearFilters}>
                                Limpiar
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )

}

export default ProductFilters