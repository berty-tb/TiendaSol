import styles from "./DetallePedido.module.css";
import InfoPedido from "../../components/InfoPedido/infoPedido";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const DetallePedido = ({ pedido, onVolver }) => {
  const formatearFecha = (fecha) => {
    return fecha.toLocaleDateString("es-AR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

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

  return (
    <div className={styles.detalleContainer}>
      <button onClick={onVolver} className={styles.volverBtn}>
        <ArrowBackIcon sx={{ fontSize: 40 }} />
        Volver a la lista
      </button>

      <div className={styles.card}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Pedido #{pedido.id}</h2>
            <p className={styles.fecha}>{formatearFecha(pedido.fecha)}</p>
          </div>
          <span className={`${styles.estadoBadge} ${getEstadoClase(pedido.estado)}`}>
            {pedido.estado}
          </span>
        </div>

        <div className={styles.infoGrid}>
          <div>
            <h3 className={styles.subtitulo}>Información del comprador</h3>
            <div className={styles.infoText}>
              <p><strong>Nombre:</strong> {pedido.comprador}</p>
              <p><strong>Método de envío:</strong> {pedido.metodoEnvio}</p>
            </div>
          </div>

          <div>
            <h3 className={styles.subtitulo}>Información de la tienda</h3>
            <div className={styles.infoText}>
              <p><strong>Minorista:</strong> {pedido.minorista}</p>
              {pedido.motivoCancelacion && (
                <p className={styles.motivoCancelacion}>
                  <strong>Motivo de cancelación:</strong> {pedido.motivoCancelacion}
                </p>
              )}
            </div>
          </div>
        </div>

        <div>
          <h3 className={styles.productosTitulo}>
            Productos ({pedido.items.length})
          </h3>
          <div className={styles.listaProductos}>
            {pedido.items.map((item, index) => (
              <InfoPedido key={index} item={item} />
            ))}
          </div>
        </div>

        <div className={styles.totalContainer}>
          <div className={styles.totalWrapper}>
            <span className={styles.totalLabel}>Total del Pedido:</span>
            <span className={styles.totalValor}>
              ${pedido.calcularTotal().toLocaleString("es-AR", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetallePedido;