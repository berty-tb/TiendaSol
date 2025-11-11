import styles from "./DetallePedido.module.css";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {EstadosPedido} from "../../constants/EstadosPedido";
import {motion} from "framer-motion";
import InfoPedido from "../../components/infoPedido/InfoPedido";

const DetallePedido = ({pedido, onVolver}) => {
  if (!pedido) {
    return null;
  }

  const formatearFecha = (fecha) => {
    if (!fecha) return 'Fecha no disponible';
    const fechaObj = fecha instanceof Date ? fecha : new Date(fecha);
    if (isNaN(fechaObj.getTime())) return 'Fecha inválida';

    return fechaObj.toLocaleDateString("es-AR", {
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
      <motion.div
          className={styles.detalleContainer}
          initial={{opacity: 0, x: -20}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.3}}
      >
        <button onClick={onVolver} className={styles.volverBtn}>
          <ArrowBackIcon sx={{fontSize: 40}}/>
          Volver a la lista
        </button>

        <motion.div
            className={styles.card}
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, delay: 0.1}}
        >
          <div className={styles.header}>
            <div>
              <h2 className={styles.title}>Pedido #{pedido.id}</h2>
              <p className={styles.fecha}>{formatearFecha(pedido.fechaCreacion)}</p>
            </div>
            <span className={`${styles.estadoBadge} ${getEstadoClase(pedido.estado)}`}>
            {pedido.estado}
          </span>
          </div>

          <div className={styles.infoGrid}>
            <div>
              <h3 className={styles.subtitulo}>Información del comprador</h3>
              <div className={styles.infoText}>
                <p><strong>Nombre:</strong> {pedido.comprador.nombre}</p>
                <p><strong>Email:</strong> {pedido.comprador.email}</p>
                <p><strong>Moneda:</strong> {pedido.moneda}</p>
              </div>
            </div>

            <div>
              <h3 className={styles.subtitulo}>Información de entrega</h3>
              <div className={styles.infoText}>
                <p>
                  <strong>Dirección:</strong>{' '}
                  {pedido.direccionEntrega.calle} {pedido.direccionEntrega.altura}
                  {pedido.direccionEntrega.piso && `, Piso ${pedido.direccionEntrega.piso}`}
                  {pedido.direccionEntrega.departamento && `, Dto. ${pedido.direccionEntrega.departamento}`}
                </p>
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
                  <InfoPedido key={index} item={item}/>
              ))}
            </div>
          </div>

          <div className={styles.totalContainer}>
            <div className={styles.totalWrapper}>
              <span className={styles.totalLabel}>Total del Pedido:</span>
              <span className={styles.totalValor}>
              ${(pedido.calcularTotal ? pedido.calcularTotal() : pedido.total || 0).toLocaleString("es-AR", {minimumFractionDigits: 2})}
            </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
  );
};

export default DetallePedido;