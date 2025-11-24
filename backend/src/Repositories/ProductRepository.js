import {ProductoInexistente} from "../Excepciones/ProductoExceptions.js";
import {ProductoModel} from "../Schema/mongoose/ProductSchema.js";
import {ListadoProductosFiltro} from "../queries/ListadoProductosFiltro.js";
import {mapToMongoCriteria} from "../mappers/ProductoFiltroMongoMapper.js";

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

    async findById(id, options = {}) {
        let query = this.model.findById(id)
            .populate({path: 'vendedor', select: 'nombre email telefono tipo _id'});

        if (options.session) query = query.session(options.session);

        const producto = await query.lean().exec();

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
    }


    async listarPorVendedor(filtroParams) {
        const listadoProductoFiltro = (filtroParams instanceof ListadoProductosFiltro) //vo
            ? filtroParams
            : new ListadoProductosFiltro(filtroParams);

        const {filter, sort, pagination, projection} = mapToMongoCriteria(listadoProductoFiltro);

        const total = await this.model.countDocuments(filter);

        const items = await this.model
            .find(filter, projection)
            .populate({path: 'vendedor', select: 'nombre email _id'})
            .sort(sort)
            .skip(pagination.skip)
            .limit(pagination.limit)
            .exec();

        return {items, total};
    }
}
