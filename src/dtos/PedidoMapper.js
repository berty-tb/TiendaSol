import {Pedido} from "../Domain/Pedido.js";
import {ItemPedido} from "../Domain/ItemPedido.js";
import {Producto} from "../Domain/Producto.js";
import {Usuario} from "../Domain/Usuario.js";
import {DireccionEntrega} from "../Domain/DireccionEntrega.js";

export class PedidoMapper {
  static toDomain(pedidoDoc) {
    const comprador = new Usuario(
        pedidoDoc.comprador.nombre,
        pedidoDoc.comprador.email,
        pedidoDoc.comprador.telefono,
        pedidoDoc.comprador.tipo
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
