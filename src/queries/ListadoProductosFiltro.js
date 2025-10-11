const SORTS = ['price_asc', 'price_desc', 'sold_desc'];

export class ListadoProductosFiltro {
    constructor({
                    vendedorId,
                    q,
                    categoria,
                    minPrice,
                    maxPrice,
                    page = 1,
                    size = 10,
                    sort = 'price_asc',
                    activo = true,
                }) {
        if (!vendedorId) throw new Error('vendedorId es requerido'); //es??
        this.q = q || null;
        this.categoria = categoria || null;
        this.minPrice = minPrice ? this._parsePrice(minPrice, 'minPrice') : null;
        this.maxPrice = maxPrice ? this._parsePrice(maxPrice, 'maxPrice') : null;
        if (this.minPrice !== null && this.maxPrice !== null && this.minPrice > this.maxPrice) {
            throw new Error('minPrice no puede ser mayor que maxPrice');
        }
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
        if (isNaN(parsed) || parsed < 1 || parsed > 100) {
            throw new Error('size tiene que estar entre 1 y 100');
        }
        return parsed;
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