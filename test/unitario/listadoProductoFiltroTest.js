import { ListadoProductosFiltro } from '../../queries/ListadoProductosFiltro.js';

describe('ListadoProductosFiltro', () => {
    test('debe crear filtro con valores validos', () => {
        const filtro = new ListadoProductosFiltro({
            vendedorId: '123',
            q: 'laptop',
            minPrice: 1000,
            maxPrice: 5000,
            page: 2,
            size: 10,
            sort: 'price_asc',
            activo: true
        });

        expect(filtro.vendedorId).toBe('123');
        expect(filtro.q).toBe('laptop');
        expect(filtro.minPrice).toBe(1000);
        expect(filtro.maxPrice).toBe(5000);
        expect(filtro.page).toBe(2);
        expect(filtro.size).toBe(10);
        expect(filtro.sort).toBe('price_asc');
        expect(filtro.activo).toBe(true);
    });

    test('debe usar valores por defecto', () => {
        const filtro = new ListadoProductosFiltro({
            vendedorId: '123'
        });

        expect(filtro.page).toBe(1);
        expect(filtro.size).toBe(10);
        expect(filtro.sort).toBe('price_asc');
        expect(filtro.activo).toBe(true);
        expect(filtro.q).toBeNull();
        expect(filtro.minPrice).toBeNull();
    });

    test('debe rechazar minPrice mayor que maxPrice', () => {
        expect(() => {
            new ListadoProductosFiltro({
                vendedorId: '123',
                minPrice: 5000,
                maxPrice: 1000
            });
        }).toThrow('minPrice no puede ser mayor que maxPrice');
    });

    test('debe rechazar page menor a 1', () => {
        expect(() => {
            new ListadoProductosFiltro({
                vendedorId: '123',
                page: 0
            });
        }).toThrow('page debe ser un numero mayor o igual a 1');
    });

    test('debe rechazar size fuera de rango', () => {
        expect(() => {
            new ListadoProductosFiltro({
                vendedorId: '123',
                size: 101
            });
        }).toThrow('size debe estar entre 1 y 100');
    });

    test('debe rechazar sort invalido', () => {
        expect(() => {
            new ListadoProductosFiltro({
                vendedorId: '123',
                sort: 'invalid_sort'
            });
        }).toThrow('sort invalido');
    });

    test('debe parsear strings a números', () => {
        const filtro = new ListadoProductosFiltro({
            vendedorId: '123',
            minPrice: '1000',
            maxPrice: '5000',
            page: '2',
            size: '20'
        });

        expect(typeof filtro.minPrice).toBe('number');
        expect(filtro.minPrice).toBe(1000);
        expect(typeof filtro.page).toBe('number');
        expect(filtro.page).toBe(2);
    });
});