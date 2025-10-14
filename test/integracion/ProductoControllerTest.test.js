import { setupTestDB, teardownTestDB, clearTestDB } from "../setup/testMemoryServer.js";  // ← agregar imports faltantes
import request from 'supertest';
import { app } from '../../src/app/testApp.js';
import { ProductoModel as Producto } from '../../src/Schema/mongoose/ProductSchema.js';

describe('GET /productos',() => {
    beforeAll(async()=>{
        await setupTestDB();
    });

    afterAll(async()=>{
        await teardownTestDB();
    });

    beforeEach(async()=> {
        await clearTestDB();

        await Producto.create([
             {
                vendedor: '507f1f77bcf86cd799439011',
                titulo: 'laptop gaming',
                descripcion: 'laptop de alto rendimiento para gaming',
                categorias: [{ nombre: 'electronica' }, { nombre: 'computacion' }],
                precio: 150000,
                moneda: 'ARS',
                stock: 5,
                activo: true,
                soldCount: 10
            },
            {
                vendedor: '507f1f77bcf86cd799439011',
                titulo: 'Mouse gamer RGB',
                descripcion: 'Mouse gaming con luces RGB',
                categorias: [{ nombre: 'electronica' }, { nombre: 'accesorios' }],
                precio: 5000,
                moneda: 'ARS',
                stock: 20,
                activo: true,
                soldCount: 50
            },
            {
                vendedor: '507f1f77bcf86cd799439011',
                titulo: 'Teclado mecanico',
                descripcion: 'Teclado gaming mecanico',
                categorias: [{ nombre: 'electronica' }],
                precio: 8000,
                moneda: 'ARS',
                stock: 15,
                activo: true,
                soldCount: 30
            },
            {
                vendedor: '507f1f77bcf86cd799439022',
                titulo: 'Monitor',
                descripcion: 'Monitor 27 pulgadas',
                categorias: [{ nombre: 'electronica' }],
                precio: 50000,
                moneda: 'ARS',
                stock: 8,
                activo: true,
                soldCount: 5
            },
            {
                vendedor: '507f1f77bcf86cd799439011',
                titulo: 'Auriculares gamer',
                descripcion: 'Auriculares con microfono',
                categorias: [{ nombre: 'electronica' }, { nombre: 'audio' }],
                precio: 12000,
                moneda: 'ARS',
                stock: 10,
                activo: true,
                soldCount: 25
            }
        ]);
    });

    describe('Dado que existen productos de un vendedor', () => {
        test('Cuando se consulta sin filtros, entonces debe devolver todos los productos activos', async()=>{
            const res = await request(app).get('/productos').query({vendedorId : '507f1f77bcf86cd799439011'}).expect(200);

            expect(res.body.items).toHaveLength(4);
            expect(res.body.total).toBe(4);
            expect(res.body.page).toBe(1);
            expect(res.body.size).toBe(10);

            res.body.items.forEach(item => {
                expect(item.vendedor).toBe('507f1f77bcf86cd799439011');
                expect(item.activo).toBe(true);
            });
        });

        test('Cuando se consulta a otro vendedor, entonces dee devolver solo sus productos', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439022').expect(200);

            expect(res.body.items).toHaveLength(1);
            expect(res.body.items[0].titulo).toBe('Monitor');
        });
    });

    describe('dado que existen productos con diferentes categorias', ()=>{
        test('Cuando se filtra por categoria electronica entonces debe devolver todos de esa categoria', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ categoria: 'electronica' }).expect(200);

            expect(res.body.items.length).toBeGreaterThan(0);

            res.body.items.forEach(item => {
                const tieneCategoria = item.categorias.some(c => c.toLowerCase() === 'electronica');
                expect(tieneCategoria).toBe(true);
            });
        });

        test('Cuando se filtra por categoria Computacion, entonces debe devolver solo la laptop', async()=>{
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ categoria: 'computacion' }).expect(200);

            expect(res.body.items).toHaveLength(1);
            expect(res.body.items[0].titulo).toBe('laptop gaming');
        });

        test('Cuando se filtra por cateogira inexistente, entonces debe devolver array vacio', async ()=> {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ categoria: 'Categoria_inexistente' }).expect(200);

            expect(res.body.items).toEqual([]);
            expect(res.body.total).toBe(0);
        });
    });

    describe('Dado q existen producots con diferentes precios', () => {
        test('Cuando se filtra por rango valido, entonces debe aplicar filtros', async()=>{
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ minPrice: 5000, maxPrice: 15000 }).expect(200);

            expect(res.body.items.length).toBeGreaterThan(0);

            res.body.items.forEach(item => {
                expect(item.precio).toBeGreaterThan(4999);
                expect(item.precio).toBeLessThan(15001);
            });
        });

        test('cuando se filtra por precio maximo, entonces debe devolver productos <= precio', async ()=> {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ maxPrice: 10000 }).expect(200);

            res.body.items.forEach(item => {
                 expect(item.precio).toBeLessThan(10001);
            });
        });
    });

    describe('Dado q existen productos con diferentes precios y ventas', () => {
        test('cuando se ordena por precio ascendente, entonces debe estar ordenado correctamente', async()=>{
            const res  = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ sort: 'price_asc' }).expect(200);

            const precios = res.body.items.map(item=>item.precio);

            for(let i=1; i<precios.length; i++){
                expect(precios[i]).toBeGreaterThanOrEqual(precios[i-1]);
            }
        });

        test('Cuando se ordena por precio descendente entonces debe estar ordenado correctamente', async()=>{
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ sort: 'price_desc' }).expect(200);

            const precios = res.body.items.map(item => item.precio);

            for(let i=1; i<precios.length; i++){
                expect(precios[i]).toBeLessThanOrEqual(precios[i-1]);
            }
        });

        test('Cuando se ordena por mas vendidos, entonces debe estar ordenado por soldcount', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ sort: 'sold_desc' }).expect(200);

            const soldCounts = res.body.items.map(item => item.soldCount);
            
            for (let i = 1; i < soldCounts.length; i++) {
                expect(soldCounts[i]).toBeLessThanOrEqual(soldCounts[i - 1]);
            }
        });

        test('cuando se usa sort invalido entonces debe devolver error 400', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ sort: 'invalid_sort' }).expect(400);

            expect(res.body.error).toBeDefined();
        });
    });

    describe('Dado que existen multples productos', () => {
        test('Cuando se solicita pagina 1 con tamanio 2, entonces debe paginar correctamente', async()=> {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ page: 1, size: 2 }).expect(200);

            expect(res.body.items.length).toBeLessThanOrEqual(2);
            expect(res.body.page).toBe(1);
            expect(res.body.size).toBe(2);
            expect(res.body.total).toBe(4);
            expect(res.body.totalPages).toBe(2);
            expect(res.body.hasNext).toBe(true);
            expect(res.body.hasPrev).toBe(false);
        });

        test('Cuando se solicita pagina 2 con tamanio 2 entonces debe deovlver estos items', async()=>{
             const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ page: 2, size: 2 }).expect(200);

             expect(res.body.items.length).toBeLessThanOrEqual(2);
             expect(res.body.page).toBe(2);
             expect(res.body.hasPrev).toBe(true);
        });

        test('cuando page es menor a 1. entonces debe devolver error 400', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ page: 0 }).expect(400);

            expect(res.body.error).toBeDefined();
        });

        test('Cuando size es menor a 1, entonces debe devolver error 400', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ size: 0 }).expect(400);

            expect(res.body.error).toBeDefined();
        });

        test('Cuando size es mayor a 100, entonces debe limitarse a 100', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ size: 200 }).expect(200);

            expect(res.body.size).toBeLessThanOrEqual(100);
        });
    });

    describe('Dado multiples filtros disponibles', () => {
        test('cuando se aplican categoria y rango de precio, entonces debe combinar filtros', async () => {
            const res = await request(app)
                .get('/productos?vendedorId=507f1f77bcf86cd799439011')
                .query({
                    categoria: 'electronica',
                    minPrice: 5000,
                    maxPrice: 15000
                })
                .expect(200);

            expect(res.body.items.length).toBeGreaterThan(0);
            
            res.body.items.forEach(item => {
                expect(item.precio).toBeGreaterThanOrEqual(5000);
                expect(item.precio).toBeLessThanOrEqual(15000);
                const tieneCategoria = item.categorias.some(c => c.toLowerCase() === 'electronica');
                expect(tieneCategoria).toBe(true);
            });
        });

        test('cuando se aplican todos los filtros, entonces debe combinarlos correctamente', async () => {
            const res = await request(app)
                .get('/productos?vendedorId=507f1f77bcf86cd799439011')
                .query({
                    categoria: 'Electronica',
                    minPrice: 5000,
                    maxPrice: 20000,
                    sort: 'price_asc',
                    page: 1,
                    size: 5
                })
                .expect(200);

            expect(res.body.items).toBeDefined();
            expect(res.body.page).toBe(1);
            expect(res.body.size).toBe(5);
        });
    });

    describe('dado que no existen productos', () => {
        test('Cuando se consulta vendedor sin productos, entonces debe devolver array vacio', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439033').expect(200);

            expect(res.body.items).toEqual([]);
            expect(res.body.total).toBe(0);
            expect(res.body.totalPages).toBe(1);
        });
    });

    describe('Dado parametros invalidos', () => {
        test('Cuando vendedorId es invalido, enotnces debe devolcer error 400', async()=>{
            const res = await request(app).get('/productos?vendedorId=invalid_id').expect(400);

            expect(res.body.error).toBeDefined();
        });

        test('cuando minPrice no es numero, entonces debe devolver error 400', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ minPrice: 'no_es_numero' }).expect(400);

            expect(res.body.error).toBeDefined();
        });

        test('cuando maxprice no es numero entonces debe devolver error 400', async () => {
            const res = await request(app).get('/productos?vendedorId=507f1f77bcf86cd799439011').query({ maxPrice: 'no_es_numero' }).expect(400);

            expect(res.body.error).toBeDefined();
        });
    });
});
