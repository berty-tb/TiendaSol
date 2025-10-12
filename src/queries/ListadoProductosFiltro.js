const SORTS = ['price_asc', 'price_desc', 'sold_desc'];

export class ListadoProductosFiltro {
    constructor({
                    vendedorId,
                    titulo,
                    descripcion,
                    categoria,
                    minPrice,
                    maxPrice,
                    page = 1,
                    size = 10,
                    sort = 'price_asc',
                    activo = true,
                }) {
        // Vendedor obligatorio
        if (!vendedorId) throw new Error('vendedorId es requerido');

        // Normalizaciones
        this.vendedorId = vendedorId;
        this.titulo       = titulo?.toString().trim() || null;
        this.descripcion  = descripcion?.toString().trim() || null;
        this.categoria = categoria?.toString().trim() || null;

        // Se validan que los precios sean numéricos
        this.minPrice = (minPrice != null) ? Number(minPrice) : null;
        this.maxPrice = (maxPrice != null) ? Number(maxPrice) : null;
        if (this.minPrice != null && Number.isNaN(this.minPrice)) throw new Error('minPrice inválido');
        if (this.maxPrice != null && Number.isNaN(this.maxPrice)) throw new Error('maxPrice inválido');
        if (this.minPrice != null && this.maxPrice != null && this.minPrice > this.maxPrice) {
            throw new Error('minPrice no puede ser mayor que maxPrice');
        }

        // Paginación
        this.page = Math.max(1, Number(page));
        this.size = Math.min(100, Math.max(1, Number(size)));

        // Sort estricto
        if (!SORTS.includes(sort)) {
            throw new Error(`sort inválido. Valores permitidos: ${SORTS.join(', ')}`);
        }
        this.sort = sort;

        // Filtro por activo (por defecto true)
        this.activo = !!activo;
    }
}
