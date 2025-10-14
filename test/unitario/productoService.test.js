import { ProductoService } from '../../src/Services/ProductoService.js';
import { ProductRepository } from '../../src/Repositories/ProductRepository.js';
import { ProductoSchema } from '../../src/Schema/mongoose/ProductSchema.js';
import mongoose from 'mongoose'; 
import { ListadoProductosFiltro } from '../../src/queries/ListadoProductosFiltro.js';
import { setupTestDB, teardownTestDB, clearTestDB } from '../setup/testMemoryServer.js';

describe ('ProductoService', () => {
    let productoService;
    let productoRepository;
    let Producto;

    beforeAll(async () => { //antes de cada test crea una bd en memoria
        await setupTestDB();
        Producto = mongoose.model('Producto', ProductoSchema);
        productoRepository = new ProductRepository(Producto);
        productoService = new ProductoService(productoRepository);
    });

    afterAll(async () => { //despues de c/test destruye la bd
        await teardownTestDB();
    });

    beforeEach(async () => {
        await clearTestDB();
    });

    describe('listarPorVendedor', () => {
        test('debe devolver productos del vendedor especifico', async() => {
            await Producto.create([
                {
                    vendedor: '507f1f77bcf86cd799439011',
                    titulo: 'Laptop Gaming',
                    descripcion: 'Laptop de alto rendimiento',
                    categorias: [{ nombre: 'electronica' }],
                    precio: 150000,
                    moneda: 'ARS',
                    stock: 5,
                    activo: true,
                    soldCount: 10
                },
                {
                    vendedor: '507f1f77bcf86cd799439011',
                    titulo: 'Mouse Gamer',
                    descripcion: 'Mouse RGB',
                    categorias: [{ nombre: 'electronica' }],
                    precio: 5000,
                    moneda: 'ARS',
                    stock: 20,
                    activo: true,
                    soldCount: 50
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
                }
            ]);

            const resultado = await productoService.listarProductosPorVendedor({
                vendedorId: '507f1f77bcf86cd799439011'
            }); //deberia traer mouse y laptop

            
            expect(resultado.items).toHaveLength(2);
            expect(resultado.total).toBe(2);
            
            resultado.items.forEach(item => {
                expect(item.vendedor.toString()).toBe('507f1f77bcf86cd799439011');
            });
        });

        test('debe filtrar por rango de precios', async() =>{
            await Producto.create([
                {
                    vendedor: '507f1f77bcf86cd799439011',
                    titulo: 'Producto Barato',
                    descripcion: 'Producto economico',
                    precio: 1000,
                    moneda: 'ARS',
                    activo: true,
                    stock: 10
                },
                {
                    vendedor: '507f1f77bcf86cd799439011',
                    titulo: 'Producto Medio',
                    descripcion: 'Producto de precio medio',
                    precio: 5000,
                    moneda: 'ARS',
                    activo: true,
                    stock: 10
                },
                {
                    vendedor: '507f1f77bcf86cd799439011',
                    titulo: 'Producto Caro',
                    descripcion: 'Producto premium',
                    precio: 15000,
                    moneda: 'ARS',
                    activo: true,
                    stock: 10
                }
            ]);

            const resultado = await productoService.listarProductosPorVendedor({
                vendedorId: '507f1f77bcf86cd799439011',
                minPrice: 2000,
                maxPrice: 10000
            }); //deberia traer el producto medio

            expect(resultado.items).toHaveLength(1);
            expect(resultado.items[0].titulo).toBe('Producto Medio');
            expect(resultado.items[0].precio).toBe(5000);
        });

        test('debe ordenar por precio ascendente', async ()=> {
            await Producto.create([
                {
                    vendedor: '507f1f77bcf86cd799439011',
                    titulo: 'Caro',
                    descripcion: 'Producto caro',
                    precio: 15000,
                    moneda: 'ARS',
                    activo: true,
                    stock: 10
                },
                {
                    vendedor: '507f1f77bcf86cd799439011',
                    titulo: 'Barato',
                    descripcion: 'Producto barato',
                    precio: 1000,
                    moneda: 'ARS',
                    activo: true,
                    stock: 10
                },
                {
                    vendedor: '507f1f77bcf86cd799439011',
                    titulo: 'Medio',
                    descripcion: 'Producto medio',
                    precio: 5000,
                    moneda: 'ARS',
                    activo: true,
                    stock: 10
                }
            ]);

            const resultado = await productoService.listarProductosPorVendedor({
                vendedorId: '507f1f77bcf86cd799439011',
                sort: 'price_asc'
            });

            const precios = resultado.items.map(item=>item.precio);
            expect(precios).toEqual([1000,5000,15000])
        });

        test('debe paginar correctamente', async() => {
            const productos = Array.from({ length: 15 }, (_, i) => ({
                vendedor: '507f1f77bcf86cd799439011',
                titulo: `Producto ${i + 1}`,
                descripcion: `Descripcion del producto ${i + 1}`,
                precio: 1000 * (i + 1),
                moneda: 'ARS',
                activo: true,
                stock: 10
            })); //no me interesa como son los productos, solo la cantidad (15) p ver si pagina bn

            await Producto.create(productos);

            const resultado = await productoService.listarProductosPorVendedor({
                vendedorId: '507f1f77bcf86cd799439011',
                page: 2,
                size: 5
            });

            expect(resultado.items).toHaveLength(5);
            expect(resultado.page).toBe(2);
            expect(resultado.size).toBe(5);
            expect(resultado.total).toBe(15);
            expect(resultado.totalPages).toBe(3);
            expect(resultado.hasPrev).toBe(true);
            expect(resultado.hasNext).toBe(true);
        });

        test('debe devolver array vacio si no hay productos', async() => {
            const resultado = await productoService.listarProductosPorVendedor({
                vendedorId: '507f1f77bcf86cd799439011'
            });

            expect(resultado.items).toEqual([]);
            expect(resultado.total).toBe(0);
        });
    });
});