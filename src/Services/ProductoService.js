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

        return ProductosPageREST(page); //Revisar DTO (equipo A)
    }
}