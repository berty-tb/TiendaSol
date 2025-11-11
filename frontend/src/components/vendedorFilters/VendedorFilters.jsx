import {useState} from 'react';
import {TextField, Select, MenuItem, FormControl, InputLabel, Button} from '@mui/material';
import styles from './VendedorFilters.module.css';

const VendedorFilters = ({onFilterChange}) => {
    const [titulo, setTitulo] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [categoria, setCategoria] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortBy, setSortBy] = useState('price_asc');

    const handleApplyFilters = () => {
        const filters = {sort: sortBy};

        if (titulo.trim()) filters.titulo = titulo.trim();
        if (descripcion.trim()) filters.descripcion = descripcion.trim();
        if (categoria.trim()) filters.categoria = categoria.trim();
        if (minPrice) filters.minPrice = minPrice;
        if (maxPrice) filters.maxPrice = maxPrice;

        onFilterChange(filters);
    };

    const handleClearFilters = () => {
        setTitulo('');
        setDescripcion('');
        setCategoria('');
        setMinPrice('');
        setMaxPrice('');
        setSortBy('price_asc');
        onFilterChange({sort: 'price_asc'});
    };

    return (
        <div className={styles.sidebarFilters}>
            <h3 className={styles.filtersTitle}>Filtrar Productos</h3>

            <div className={styles.filterGroup}>
                <TextField
                    label="Buscar por título"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    className={styles.filterInput}
                />
            </div>

            <div className={styles.filterGroup}>
                <TextField
                    label="Buscar por descripción"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    className={styles.filterInput}
                />
            </div>

            <div className={styles.filterGroup}>
                <TextField
                    label="Categoría"
                    variant="outlined"
                    size="small"
                    fullWidth
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    className={styles.filterInput}
                />
            </div>

            <div className={styles.filterGroup}>
                <h4 className={styles.filterSubtitle}>Rango de Precio</h4>
                <div className={styles.priceRange}>
                    <TextField
                        label="Mínimo"
                        type="number"
                        variant="outlined"
                        size="small"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className={styles.priceInput}
                    />
                    <span className={styles.priceSeparator}>-</span>
                    <TextField
                        label="Máximo"
                        type="number"
                        variant="outlined"
                        size="small"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className={styles.priceInput}
                    />
                </div>
            </div>

            <div className={styles.filterGroup}>
                <FormControl fullWidth size="small">
                    <InputLabel>Ordenar por</InputLabel>
                    <Select
                        value={sortBy}
                        label="Ordenar por"
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <MenuItem value="price_asc">Precio: Menor a Mayor</MenuItem>
                        <MenuItem value="price_desc">Precio: Mayor a Menor</MenuItem>
                        <MenuItem value="sold_count_desc">Más Vendidos</MenuItem>
                    </Select>
                </FormControl>
            </div>

            <div className={styles.filterActions}>
                <Button
                    variant="contained"
                    fullWidth
                    onClick={handleApplyFilters}
                    className={styles.applyButton}
                    sx={{
                        background: 'linear-gradient(135deg, var(--color-gradient-start), var(--color-gradient-end))',
                        color: 'white',
                        fontWeight: 'bold',
                        mb: 1,
                        '&:hover': {
                            opacity: 0.9,
                        }
                    }}
                >
                    Aplicar Filtros
                </Button>
                <Button
                    variant="outlined"
                    fullWidth
                    onClick={handleClearFilters}
                    className={styles.clearButton}
                    sx={{
                        borderColor: 'var(--color-accent)',
                        color: 'var(--color-accent)',
                        '&:hover': {
                            borderColor: 'var(--color-accent)',
                            backgroundColor: 'rgba(255, 107, 53, 0.05)',
                        }
                    }}
                >
                    Limpiar Filtros
                </Button>
            </div>
        </div>
    );
};

export default VendedorFilters;

