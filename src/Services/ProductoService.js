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

    async listarPorVendedor(params) {
        //VO u objeto de valor
        const vo = (params instanceof ListadoProductosFiltro)
            ? params
            : new ListadoProductosFiltro(params);

        const {items, total} = await this.productRepository.listarPorVendedor(vo);

        const page = new Page({
            items,
            total,
            page: vo.page,
            size: vo.size,
        });

        return ProductosPageREST(page); //Revisar DTO (equipo A)
    }

    //Chequar si generar endpoint o hardcodear en bbdd
    //Verificar si hace falta usar transaction
    async incrementarSoldCount(items) {
        validateItems(items)

        const session = await mongoose.startSession();
        session.startTransaction();
        try {
            await this.productRepository.incrementarSoldCount(items, session);
            await session.commitTransaction();
        } catch (err) {
            await session.abortTransaction();
            throw err;
        } finally {
            await session.endSession();
        }
    } //Devolver DTO? (equipo A)
}