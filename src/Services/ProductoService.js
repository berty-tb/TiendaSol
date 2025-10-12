import {ProductRepository} from "../Repositories/ProductRepository.js";
import {ListadoProductosFiltro} from "../queries/ListadoProductosFiltro.js";
import {Page} from "../pagination/Page.js";
import {ProductosPageREST} from "../dtos/ProductoREST.js";
import {Producto} from "../Domain/Producto.js";
import {validateItems} from "../Utils/Utils.js";
import mongoose from "mongoose";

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

    async listarProductosPorVendedor(params) {
        const requestProducto = (params instanceof ListadoProductosFiltro)
            ? params
            : new ListadoProductosFiltro(params);

        const {items, total} = await this.productRepository.listarPorVendedor(requestProducto);

        const page = new Page({
            items,
            total,
            page: requestProducto.page,
            size: requestProducto.size,
        });

        return ProductosPageREST(page); //Revisar DTO (equipo A)
    }
}