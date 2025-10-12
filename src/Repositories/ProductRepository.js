import {ProductoInexistente} from "../Excepciones/ProductoExceptions.js";
import {ProductoModel} from "../models/ProductSchema.js";
import {ListadoProductosFiltro} from "../queries/ListadoProductosFiltro.js";
import {mapToMongoCriteria} from "../Repositories/mappers/ProductoFiltroMongoMapper.js";

export class ProductRepository {
    constructor() {
        this.model = ProductoModel;
    }

    async save(productoData) {
        const producto = new this.model(productoData);
        return await producto.save();
    }

    async findAll() {
        return await this.model.find().exec();
    }

    async findById(id) {
        const producto = await this.model.findById(id).exec()
            .findById(id)
            .populate({path: 'vendedor', select: 'nombre email telefono tipo _id'})
            .lean()
            .exec();

        if (!producto) {
            throw new ProductoInexistente(id);
        }
        return producto;
    }

    async findOneAndUpdate(filter, update, options = {}) {
        return ProductoModel.findOneAndUpdate(filter, update, {
            new: true,
            ...options
        });
    

    async listarPorVendedor(filtroParams) {
        const listadoProductoFiltro = (filtroParams instanceof ListadoProductosFiltro) //vo
            ? filtroParams
            : new ListadoProductosFiltro(filtroParams);

        const {filter, sort, pagination, projection} = mapToMongoCriteria(listadoProductoFiltro);

         const total = await this.model.countDocuments(filter);

         const items = await this.model
             .find(filter, projection)
             .sort(sort)
             .skip(pagination.skip)
             .limit(pagination.limit)
             .exec();

         return {items, total}; 
     }

async listarPorVendedor(vo) {
    const { filter, sort, pagination } = mapToMongoCriteria(vo);

    const [items, total] = await Promise.all([
        this.model
            .find(filter)          
            .sort(sort)                
            .skip(pagination.skip)     
            .limit(pagination.limit)   
            .lean(), //items
        this.model.countDocuments(filter) //total
    ]);

    return { items, total };
}

    async incrementarSoldCount(items, session) {
        const ops = items.map(it => ({
            updateOne: {
                filter: {_id: it.getProducto()._id},
                update: {$inc: {soldCount: it.getCantidad()}},
            },
        }));
        const result = await ProductoModel.bulkWrite(ops, {session});
        return result;
    }
}
