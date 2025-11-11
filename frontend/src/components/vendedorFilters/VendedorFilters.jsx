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
                        inputProps={{
                            step: 500,
                            min: 0
                        }}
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
                        inputProps={{
                            step: 1000,
                            min: 0
                        }}
                    />
                </div>
            </div>

            <div className={styles.filterGroup}>
                <FormControl fullWidth size="small" className={styles.filterInput}>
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
                        background: 'linear-gradient(135deg, #FF6B35, #FF8C00)',
                        color: 'white',
                        fontWeight: 'bold',
                        mb: 1.5,
                        boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #FF8C00, #FFA500)',
                            boxShadow: '0 6px 16px rgba(255, 107, 53, 0.4)',
                            transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s ease',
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
                        borderColor: '#FF6B35',
                        color: '#FF6B35',
                        borderWidth: '2px',
                        fontWeight: 'bold',
                        '&:hover': {
                            borderColor: '#FF6B35',
                            backgroundColor: 'rgba(255, 107, 53, 0.08)',
                            borderWidth: '2px',
                            transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s ease',
                    }}
                >
                    Limpiar Filtros
                </Button>
            </div>
        </div>
    );
};

export default VendedorFilters;

