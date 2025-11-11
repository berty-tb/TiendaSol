import {ListadoProductosFiltro} from "../queries/ListadoProductosFiltro.js";
import {Page} from "../pagination/Page.js";
import {Producto} from "../Domain/Producto.js";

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
        productoData.fotos
    );

    return await this.productRepository.save(producto);
  }

  async listarProductosPorVendedor(filtros) {
    const filtroParams = (filtros instanceof ListadoProductosFiltro)
        ? filtros
        : new ListadoProductosFiltro(filtros);

    const {items, total} = await this.productRepository.listarPorVendedor(filtroParams);

    const page = new Page({
      items,
      total,
      page: filtroParams.page,
      size: filtroParams.size,
    });

    return page;
  }

  async listProductos() {
    try {
      return await this.productRepository.findAll();
    } catch (error) {
      console.error("Error en ProductoService.listProductos:", error);
      throw new Error("No se pudieron obtener los productos");
    }
  }

  async obtenerProductoPorId(id) {
    return await this.productRepository.findById(id);
  }
}