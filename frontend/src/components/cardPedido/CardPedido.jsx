import styles from "./CardPedido.module.css";
import { LocalMall, LocalShipping, Payments, Person, NavigateNext } from "@mui/icons-material";
import { EstadosPedido } from "../../constants/EstadosPedido";

const CardPedido = ({ pedido, onVerDetalle }) => {
  if (!pedido) {
    return null;
  }

  const getEstadoClase = (estado) => {
    const clases = {
      [EstadosPedido.PENDIENTE]: styles.pendiente,
      [EstadosPedido.CONFIRMADO]: styles.confirmado,
      [EstadosPedido.EN_PREPARACION]: styles.enPreparacion,
      [EstadosPedido.ENVIADO]: styles.enviado,
      [EstadosPedido.ENTREGADO]: styles.entregado,
      [EstadosPedido.CANCELADO]: styles.cancelado,
    };
    return clases[estado] || styles.estadoDefault;
  };

  const formatearFecha = (fecha) => {
    if (!fecha) return 'Fecha no disponible';
    const fechaObj = fecha instanceof Date ? fecha : new Date(fecha);
    if (isNaN(fechaObj.getTime())) return 'Fecha inválida';
    
    return fechaObj.toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardBody}>
        <div className={styles.cardHeader}>
          <div>
            <h3 className={styles.cardTitle}>Pedido #{pedido.id}</h3>
            <div className={styles.cardFecha}>
              {formatearFecha(pedido.fechaCreacion)}
            </div>
          </div>
          <span className={`${styles.estadoBadge} ${getEstadoClase(pedido.estado)}`}>
            {pedido.estado?.replace(/_/g, " ") || 'Desconocido'}
          </span>
        </div>

        <div className={styles.infoGrid}>
          <div className={styles.itemInfo}>
            <Person sx={{ color: "#FFAE5D", fontSize: 40 }} />
            <div>
              <p className={styles.itemLabel}>Comprador</p>
              <p className={styles.itemValue}>
                {typeof pedido.comprador === 'object' && pedido.comprador?.nombre
                  ? pedido.comprador.nombre
                  : pedido.comprador}
              </p>
            </div>
          </div>

          <div className={styles.itemInfo}>
            <LocalShipping sx={{ color: "#FFAE5D", fontSize: 40 }} />
            <div>
              <p className={styles.itemLabel}>Dirección de Entrega</p>
              <p className={styles.itemValue}>
                {typeof pedido.direccionEntrega === 'object' && pedido.direccionEntrega?.calle
                  ? `${pedido.direccionEntrega.calle} ${pedido.direccionEntrega.altura}`
                  :  pedido.direccionEntrega}
              </p>
            </div>
          </div>

          <div className={styles.itemInfo}>
            <Payments sx={{ color: "#FFAE5D", fontSize: 40 }} />
            <div>
              <p className={styles.itemLabel}>Moneda</p>
              <p className={styles.itemValue}>{pedido.moneda}</p>
            </div>
          </div>

          <div className={styles.itemInfo}>
            <LocalMall sx={{ color: "#FFAE5D", fontSize: 40 }} />
            <div>
              <p className={styles.itemLabel}>Items</p>
              <p className={styles.itemValue}>{pedido.items.length} producto(s)</p>
            </div>
          </div>
        </div>

        {pedido.motivoCancelacion && (
          <div className={styles.motivoCancelacion}>
            <p>
              <strong>Motivo de cancelación:</strong> {pedido.motivoCancelacion}
            </p>
          </div>
        )}

        <div className={styles.cardFooter}>
          <div>
            <p className={styles.totalLabel}>Total</p>
            <p className={styles.totalValue}>
              ${(pedido.calcularTotal ? pedido.calcularTotal() : pedido.total || 0).toLocaleString("es-AR", { minimumFractionDigits: 2 })}
            </p>
          </div>
          <button
            onClick={() => onVerDetalle(pedido)}
            className={styles.btnDetalle}
          >
            Ver Detalle
            <NavigateNext />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPedido;