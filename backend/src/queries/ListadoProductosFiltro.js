const SORTS = ['price_asc', 'price_desc', 'sold_desc'];

export class ListadoProductosFiltro {
    constructor({
                    vendedorId,
                    //q,
                    titulo,
                    descripcion,
                    categoria,
                    minPrice,
                    maxPrice,
                    page = 1,
                    size = 12,
                    sort = 'price_asc',
                    activo = true,
                }) {
    
        // if (!vendedorId) throw new Error('vendedorId es requerido');
        if (!vendedorId) {
            this.vendedorId = null;
        } else if (!this._esIdValido(vendedorId)) {
            throw new Error('vendedorId debe ser un ObjectId valido');
        } else {
            this.vendedorId = vendedorId;
        }
       
        //this.q = q?.toString().trim() || null; 
        this.titulo       = titulo?.toString().trim() || null;
        this.descripcion  = descripcion?.toString().trim() || null;
        this.categoria = categoria?.toString().trim() || null;

        this.minPrice = (minPrice != null && minPrice !== '') ? this._parsePrice(minPrice, 'minPrice') : null;
        this.maxPrice = (maxPrice != null && maxPrice !== '') ? this._parsePrice(maxPrice, 'maxPrice') : null;
        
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

    _esIdValido(id) {
        return /^[0-9a-fA-F]{24}$/.test(id);
    }

    //Getters
    getVendedorId() { return this.vendedorId; }
    getTitulo() { return this.titulo; }
    getDescripcion() { return this.descripcion; }
    getCategoria() { return this.categoria; }
    getMinPrice() { return this.minPrice; }
    getMaxPrice() { return this.maxPrice; }
    getPage() { return this.page; }
    getSize() { return this.size; }
    getSort() { return this.sort; }
    isActivo() { return this.activo; }
   // getQ() { return this.q; }
}