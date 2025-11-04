import { ItemPedido } from '../Domain/ItemPedido.js';
import _ from 'lodash';

export function validateItems(itemsPedido) {
    if (!Array.isArray(itemsPedido) || itemsPedido.length === 0) {
        throw new Error('Se esperaba una lista no vacía de ItemPedido.');
    }

    for (const [index, item] of itemsPedido.entries()) {
        if (!(item instanceof ItemPedido)) {
            throw new Error(`El elemento en la posición ${index} no es un ItemPedido válido.`);
        }

        // Validar que tenga producto y cantidad válidos
        const producto = item.getProducto?.();
        const cantidad = item.getCantidad?.();

        if (_.isNil(producto) || _.isNil(cantidad)) {
            throw new Error(
                `El ItemPedido en posición ${index} tiene producto o cantidad inválidos: producto=${producto}, cantidad=${cantidad}`
            );
        }

        // Validar que el producto tenga un _id (si es un documento Mongoose)
        if (producto && !producto._id) {
            throw new Error(`El producto en el ItemPedido #${index} no tiene un _id válido.`);
        }
    }

    return true;
}
