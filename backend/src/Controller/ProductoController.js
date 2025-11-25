import {ProductoInexistente, ProductoInvalido} from "../Excepciones/ProductoExceptions.js";
import {ProductoREST, ProductosPageREST} from "../dtos/ProductoREST.js";
import ListadoProductosFiltro from "../dtos/ListadoProductosFiltros.js";
import {ProductoModel} from "../Schema/mongoose/ProductSchema.js";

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
// controllers/productosController.js
  async listarProductosPorVendedor(req, res) {
    try {
      const vendedorId = req.query.vendedorId ?? null;
      const titulo = req.query.titulo ?? null;
      const descripcion = req.query.descripcion ?? null;
      const categoria = req.query.categoria ?? null;
      const minPrice = req.query.minPrice != null ? parseFloat(req.query.minPrice) : null;
      const maxPrice = req.query.maxPrice != null ? parseFloat(req.query.maxPrice) : null;
      const page = req.query.page != null ? parseInt(req.query.page, 10) : undefined;
      const size = req.query.size != null ? parseInt(req.query.size, 10) : undefined;
      const sort = req.query.sort ?? null;

      let activos = req.query.activo ?? req.query.activos ?? undefined;
      if (activos !== undefined) {
        activos = (String(activos).toLowerCase() === "true" || String(activos) === "1");
      }

      const q = (req.query.q ?? req.query.buscar ?? "").trim() || null;

      const filtros = new ListadoProductosFiltro({
        vendedorId,
        titulo,
        descripcion,
        categoria,
        minPrice,
        maxPrice,
        page,
        size,
        sort,
        activo: activos,
        q
      });

      const resultado = await this.productoService.listarProductosPorVendedor(filtros);

      return res.status(200).json(ProductosPageREST(resultado));
    } catch (err) {
      if (err.message &&
          (err.message.includes('requerido') ||
              err.message.includes('invalido') ||
              err.message.includes('mayor') ||
              err.message.includes('valido') ||
              err.message.includes('positivo') ||
              err.message.includes('numero'))) {
        return res.status(400).json({error: err.message});
      }
      console.error(err);
      return res.status(500).json({error: err.message || "error interno"});
    }
  }

  async sugerencias(req, res) {
    try {
      const q = req.query.q?.trim();
      if (!q) return res.json([]);

      const resultados = await ProductoModel
          .find(
              {$text: {$search: q}},
              {score: {$meta: "textScore"}, nombre: 1}
          )
          .sort({score: {$meta: "textScore"}})
          .limit(5)
          .exec();

      return res.json(resultados.map(r => ({
        id: r._id,
        nombre: r.nombre
      })));
    } catch (err) {
      console.error(err);
      return res.status(500).json({error: err.message});
    }
  }

}