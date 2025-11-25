import {Page} from "../pagination/Page.js";
import {Producto} from "../Domain/Producto.js";
import ListadoProductosFiltro from "../dtos/ListadoProductosFiltros.js";

export class ProductoService {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  async createProducto(productoData) {
    const producto = new Producto(
        productoData.vendedor,
        productoData.titulo,
        productoData.descripcion,
        productoData.categorias,
        productoData.precio,
        productoData.moneda,
        productoData.stock,
        productoData.fotos,
        this.activo = true,
    );

    return await this.productRepository.save(producto);
  }

  async listarProductosPorVendedor(filtros) {
    const filtroParams = (filtros instanceof Object && filtros.constructor.name === "ListadoProductosFiltro")
        ? filtros
        : new ListadoProductosFiltro(filtros);

    const {items, total} = await this.productRepository.listarPorVendedor(filtroParams);

    return new Page({
      items,
      total,
      page: filtroParams.getPage(),
      size: filtroParams.getSize()
    });
  }

  async listProductos() {
    try {
      return await this.productRepository.findAll();
    } catch (error) {
      throw new Error("No se pudieron obtener los productos");
    }
  }

  async obtenerProductoPorId(id) {
    return await this.productRepository.findById(id);
  }
}