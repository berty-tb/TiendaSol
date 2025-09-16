import { CambioDeEstadoInvalido } from "../Excepciones/CambioDeEstadoExceptions.js";

export class CambioEstadoPedido{
    constructor(Pedido, EstadoPedido, usuario, motivo) {
      validarParametros(Pedido, EstadoPedido, usuario, motivo)
      this.fechaCambio = new Date();
      this.estadoPedido = EstadoPedido;
      this.Pedido = Pedido;
      this.usuario = usuario;
      this.motivo = motivo;
    }

    static validarParametros(Pedido, EstadoPedido, usuario, motivo) {
    if ([Pedido, EstadoPedido, usuario, motivo].some(v => !v)) {
      throw new CambioDeEstadoInvalido(`El CambioDeEstadio necesita pedido, estadoPedido, Usuario y motivo, se recibio Pedido: ${Pedido}, EstadoPedido: ${EstadoPedido}, Usuario: ${usuario}, motivo: ${motivo}`);
    }
  }
}