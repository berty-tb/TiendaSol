export class CambioEstadoPedido{
    constructor(Pedido, EstadoPedido, usuario, motivo) {
      this.fechaCambio = new Date();
      this.estadoPedido = EstadoPedido;
      this.Pedido = Pedido;
      this.usuario = usuario;
      this.motivo = motivo;
    }
}