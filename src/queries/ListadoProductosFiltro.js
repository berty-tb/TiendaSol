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
        this.page = this._parsePage(page);
        this.size = this._parseSize(size);
        this.sort = this._parseSort(sort);
        this.activo = this._parseBoolean(activo);
    }
    
    _parsePrice(valor, precio) {
        const parsed = parseFloat(valor);
        if (isNaN(parsed) || parsed < 0) {
            throw new Error(`${precio} tiene que ser un numero positivo`);
        }
        return parsed;
    }
    
    _parsePage(valor) {
        const parsed = parseInt(valor, 10);
        if (isNaN(parsed) || parsed < 1) {
            throw new Error('page tiene que ser un numero mayor o igual a 1');
        }
        return parsed;
    }
    
    _parseSize(valor) {
        const parsed = parseInt(valor, 10);
        if (isNaN(parsed) || parsed < 1) {
            throw new Error('size tiene que ser un numero mayor o igual a 1');
        }
        return Math.min(parsed, 100);
    }
    
    _parseSort(valor) {
        if (!SORTS.includes(valor)) {
            throw new Error(`sort invalido. Valores permitidos: ${SORTS.join(', ')}`);
        }
        return valor;
    }
    
    _parseBoolean(value) {
        if (value === undefined || value === null) return true;
        if (typeof value === 'boolean') return value;
        if (value === 'true') return true;
        if (value === 'false') return false;
        return true;
    }
}