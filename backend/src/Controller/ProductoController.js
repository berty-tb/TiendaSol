import {ProductoInvalido, ProductoInexistente} from "../Excepciones/ProductoExceptions.js";
import {ProductoSchema} from "../Schema/zod/ProductoSchema.js";
import {ProductoREST, ProductosPageREST} from "../dtos/ProductoREST.js";
import {ListadoProductosFiltro} from "../queries/ListadoProductosFiltro.js";


/**
 * @swagger
 * tags:
 *   name: Productos
 *   description: Endpoints para gestión de productos por vendedor
 */
export class ProductoController {
  constructor(productoService) {
    this.productoService = productoService;
  }

  async crearProducto(req, res) {
    try {
      const body = req.body;
      const productoParsed = ProductoSchema.safeParse(body);
      if (!productoParsed.success) {
        return res.status(400).json(productoParsed.error.issues);
      }
      const producto = await this.productoService.createProducto(productoParsed.data);

      return res.status(201).json(producto);
    } catch (err) {
      if (err instanceof ProductoInvalido) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async listarProductos(req, res) {
    try {
      const productos = await this.productoService.listProductos();
      const productosDTO = productos.map(ProductoREST);
      return res.status(200).json(productosDTO);
    } catch (err) {
      if (err instanceof ProductoInvalido) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

  async obtenerProductoPorId(req, res) {
    try {
      const producto = await this.productoService.obtenerProductoPorId(req.params.id);
      return res.status(200).json(ProductoREST(producto));
    } catch (err) {
      if (err instanceof ProductoInvalido) {
        return res.status(400).json({error: err.message});
      }

      if (err instanceof ProductoInexistente) {
        return res.status(404).json({error: err.message});
      }

      if (err.name === 'CastError') {
        return res.status(400).json({error: 'Identificador inválido'});
      }

      return res.status(500).json({error: err.message});
    }
  }

  //para q lo parsee el swagger-jsdoc del docs.swagger/config.js
  //(los $ref son referencias a componentes definidos en components.yaml)
  /**
   * @swagger
   * /productos:
   *   get:
   *     summary: Listar productos de un vendedor con la posibilidad de aplicar filtros
   *     description: |
   *       Obtiene todos los productos activos de un vendedor con filtros opcionales.
   *
   *       **Capacidades:**
   *         - Filtro por vendedor (obligatorio)
   *       - Filtro por titulo del producto (busqueda parcial)
   *       - Filtro por descripcion del producto (busqueda parcial)
   *       - Filtro por categoria (case-insensitive)
   *       - Rango de precios (min/max)
   *       - Ordenamiento por precio ascendente/descendente o cantidad vendida
   *
   *     tags: [Productos]
   *     parameters:
   *       - $ref: '#/components/parameters/VendedorIdQuery'
   *       - $ref: '#/components/parameters/TituloQuery'
   *       - $ref: '#/components/parameters/DescripcionQuery'
   *       - $ref: '#/components/parameters/CategoriaQuery'
   *       - $ref: '#/components/parameters/MinPriceQuery'
   *       - $ref: '#/components/parameters/MaxPriceQuery'
   *       - $ref: '#/components/parameters/SortQuery'
   *       - $ref: '#/components/parameters/PageQuery'
   *       - $ref: '#/components/parameters/SizeQuery'
   *     responses:
   *       200:
   *         description: Lista de productos obtenida exitosmente
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ProductosPage'
   *             examples:
   *               sinFiltros:
   *                 summary: Consulta sin filtros
   *                 value:
   *                   items:
   *                     - id: "6749e0c42a1c8a9d01c5b3e2"
   *                       vendedor: "507f1f77bcf86cd799439011"
   *                       titulo: "Laptop Gaming ROG Strix"
   *                       descripcion: "Laptop de alto rendimiento"
   *                       categorias: ["electronica", "computacion"]
   *                       precio: 235000
   *                       moneda: "ARS"
   *                       stock: 5
   *                       activo: true
   *                       soldCount: 23
   *                   total: 127
   *                   page: 1
   *                   size: 10
   *                   totalPages: 13
   *                   hasNext: true
   *                   hasPrev: false
   *                   nextPage: 2
   *                   prevPage: null
   *               conFiltros:
   *                 summary: Con categoria y precio
   *                 value:
   *                   items:
   *                     - id: "6749e0c42a1c8a9d01c5b3e3"
   *                       titulo: "Mouse Gaming RGB"
   *                       categorias: ["electronica", "accesorios"]
   *                       precio: 8500
   *                       soldCount: 67
   *                   total: 5
   *                   page: 1
   *                   size: 10
   *                   totalPages: 1
   *                   hasNext: false
   *                   hasPrev: false
   *               conBusquedaTexto:
   *                 summary: Busqueda por titulo y descripcion
   *                 value:
   *                   items:
   *                     - id: "6749e0c42a1c8a9d01c5b3e2"
   *                       titulo: "Laptop Gaming ROG Strix G15"
   *                       descripcion: "Laptop de alto rendimiento con procesador Intel Core i7"
   *                       categorias: ["electronica", "computacion"]
   *                       precio: 235000
   *                       soldCount: 23
   *                   total: 3
   *                   page: 1
   *                   size: 10
   *                   totalPages: 1
   *                   hasNext: false
   *                   hasPrev: false
   *               vacio:
   *                 summary: Sin resultados
   *                 value:
   *                   items: []
   *                   total: 0
   *                   page: 1
   *                   size: 10
   *                   totalPages: 0
   *                   hasNext: false
   *                   hasPrev: false
   *                   nextPage: null
   *                   prevPage: null
   *       400:
   *         $ref: '#/components/responses/BadRequest'
   *       404:
   *         $ref: '#/components/responses/NotFound'
   *       500:
   *         $ref: '#/components/responses/InternalServerError'
   */
  async listarProductosPorVendedor(req, res) {
    try {
      const filtros = new ListadoProductosFiltro({
        vendedorId: req.query.vendedorId,
        titulo: req.query.titulo,
        descripcion: req.query.descripcion,
        categoria: req.query.categoria,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
        page: req.query.page,
        size: req.query.size,
        sort: req.query.sort,
        activos: req.query.activo
      });

      const resultado = await this.productoService.listarProductosPorVendedor(filtros);

      return res.status(200).json(ProductosPageREST(resultado));

    } catch (err) {//errores definidos en ListaodProductosFiltro
      if (err.message.includes('requerido') ||
          err.message.includes('invalido') ||
          err.message.includes('mayor') ||
          err.message.includes('valido') ||
          err.message.includes('positivo') ||
          err.message.includes('numero')) {
        return res.status(400).json({error: err.message});
      }
      return res.status(500).json({error: err.message});
    }
  }

}