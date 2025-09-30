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

  async listProductos() {
    return await this.productRepository.findAll();
  }
}