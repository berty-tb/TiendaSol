export class MockProductRepository {
    constructor(productos = null) {
        this.productos = productos || [
            {
                _id: '1',
                vendedor: '507f1f77bcf86cd799439011',
                titulo: 'Laptop Gaming',
                descripcion: 'Laptop de alto rendimiento para gaming',
                categorias: [{ nombre: 'electronica' }, { nombre: 'computacion' }],
                precio: 150000,
                moneda: 'ARS',
                stock: 5,
                activo: true,
                soldCount: 10
            },
            {
                _id: '2',
                vendedor: '507f1f77bcf86cd799439011',
                titulo: 'Mouse Gamer RGB',
                descripcion: 'Mouse gaming con luces RGB',
                categorias: [{ nombre: 'electronica' }, { nombre: 'accesorios' }],
                precio: 5000,
                moneda: 'ARS',
                stock: 20,
                activo: true,
                soldCount: 50
            },
            {
                _id: '3',
                vendedor: '507f1f77bcf86cd799439011',
                titulo: 'Teclado Mecánico',
                descripcion: 'Teclado gaming mecánico',
                categorias: [{ nombre: 'electronica' }],
                precio: 8000,
                moneda: 'ARS',
                stock: 15,
                activo: true,
                soldCount: 30
            },
            {
                _id: '4',
                vendedor: 'otro_vendedor_123',
                titulo: 'Monitor 27 pulgadas',
                descripcion: 'Monitor full HD',
                categorias: [{ nombre: 'electronica' }],
                precio: 50000,
                moneda: 'ARS',
                stock: 8,
                activo: true,
                soldCount: 5
            },
            {
                _id: '5',
                vendedor: '507f1f77bcf86cd799439011',
                titulo: 'Auriculares Gamer',
                descripcion: 'Auriculares con micrófono',
                categorias: [{ nombre: 'electronica' }, { nombre: 'audio' }],
                precio: 12000,
                moneda: 'ARS',
                stock: 10,
                activo: true,
                soldCount: 25
            }
        ];
        
        this.llamadas = {//registr llamadas
            listarProductosPorVendedor: []
        };
    }

    async listarProductosPorVendedor(vo) {
        this.llamadas.listarProductosPorVendedor.push(vo);

        if (!vo.vendedorId) {
            throw new Error('vendedorId es obligatorio');
        }

        let items = this.productos.filter(p => {
            if (p.vendedor !== vo.vendedorId) return false;
            
            if (p.activo !== vo.activo) return false;
            
            if (vo.q) {
                const regex = new RegExp(vo.q, 'i');
                const tieneEnTexto = 
                    regex.test(p.titulo) || 
                    regex.test(p.descripcion) ||
                    p.categorias.some(c => regex.test(c.nombre));
                if (!tieneEnTexto) return false;
            }
            
            if (vo.categoria) {
                const tieneCategoria = p.categorias.some(c => c.nombre === vo.categoria);
                if (!tieneCategoria) return false;
            }
            
            if (vo.minPrice != null && p.precio < vo.minPrice) return false;
            if (vo.maxPrice != null && p.precio > vo.maxPrice) return false;
            
            return true;
        });

        const total = items.length;

        const sortFunctions = {
            price_asc: (a, b) => a.precio - b.precio,
            price_desc: (a, b) => b.precio - a.precio,
            sold_desc: (a, b) => b.soldCount - a.soldCount
        };
        items.sort(sortFunctions[vo.sort] || sortFunctions.price_asc);

        const skip = (vo.page - 1) * vo.size;
        items = items.slice(skip, skip + vo.size);

        return { items, total };
    }

    fueLlamadoConVendedor(vendedorId) {
        return this.llamadas.listarProductosPorVendedor.some(
            vo => vo.vendedorId === vendedorId
        );
    }

    obtenerUltimaLlamada() {
        const llamadas = this.llamadas.listarProductosPorVendedor;
        return llamadas[llamadas.length - 1];
    }

    reset() {
        this.llamadas = { listarProductosPorVendedor: [] };
    }
}