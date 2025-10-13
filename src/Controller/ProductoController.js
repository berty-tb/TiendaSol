import {ProductoInvalido} from "../Excepciones/ProductoExceptions.js";
import {ProductoSchema} from "../Schema/ProductoSchema.js";
import {ProductosPageREST} from "../dtos/ProductoREST.js";
import { ListadoProductosFiltro } from "../queries/ListadoProductosFiltro.js";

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

  async listarProductosPorVendedor(req, res) {
    try{
      const filtros =  new ListadoProductosFiltro({
        vendedorId: req.params.vendedorId,
        q: req.query.q,
        categoria: req.query.categoria,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
        //no se si van pero las dejo x ahora
        page: req.query.page,
        size: req.query.size,
        sort: req.query.sort,
        activos: req.query.activo
      });

      const resultado = await this.productoService.listarProductosPorVendedor(filtros);
      
      return res.status(200).json(ProductosPageREST(resultado));
      
      } catch (err) {
            if (err instanceof ProductoInvalido || err instanceof Error) {
                return res.status(400).json({ error: err.message });
            }
            return res.status(500).json({ error: err.message });
        }
  }

}