import {Pedido} from "../Domain/Pedido.js";
import {ItemPedido} from "../Domain/ItemPedido.js";
import {Producto} from "../Domain/Producto.js";
import {Usuario} from "../Domain/Usuario.js";
import {DireccionEntrega} from "../Domain/DireccionEntrega.js";

export class PedidoMapper {
  static toDomain(pedidoDoc) {
    if (!pedidoDoc) {
      throw new Error("PedidoMapper.toDomain: se recibió 'pedidoDoc' nulo o indefinido");
    }
    if (!pedidoDoc.comprador) {
      throw new Error("PedidoMapper.toDomain: el documento de pedido no contiene 'comprador'");
    }
    if (!pedidoDoc.direccionEntrega) {
      throw new Error("PedidoMapper.toDomain: el documento de pedido no contiene 'direccionEntrega'");
    }
    if (!Array.isArray(pedidoDoc.items) || pedidoDoc.items.length === 0) {
      throw new Error("PedidoMapper.toDomain: el documento de pedido no contiene 'items' válidos");
    }

    const comprador = new Usuario(
        pedidoDoc.comprador._id,
        pedidoDoc.comprador.email,
        pedidoDoc.comprador.telefono,
        pedidoDoc.comprador.tipo,
    );

    const direccion = new DireccionEntrega(
        pedidoDoc.direccionEntrega.calle,
        pedidoDoc.direccionEntrega.altura,
        pedidoDoc.direccionEntrega.piso,
        pedidoDoc.direccionEntrega.departamento,
        pedidoDoc.direccionEntrega.codigoPostal,
        pedidoDoc.direccionEntrega.ciudad,
        pedidoDoc.direccionEntrega.provincia,
        pedidoDoc.direccionEntrega.pais,
        pedidoDoc.direccionEntrega.lat,
        pedidoDoc.direccionEntrega.lon,
        pedidoDoc.direccionEntrega.usuario,
    );

    const items = pedidoDoc.items.map(itemDoc => {
      const producto = new Producto(
          itemDoc.producto.vendedor,
          itemDoc.producto.titulo,
          itemDoc.producto.descripcion,
          itemDoc.producto.categorias,
          itemDoc.producto.precio,
          itemDoc.producto.moneda,
          itemDoc.producto.stock,
          itemDoc.producto.fotos,
      );

      return new ItemPedido(producto, itemDoc.cantidad, itemDoc.precioUnitario);
    });

    return new Pedido(comprador, pedidoDoc.moneda, direccion, items);
  }
}
