import styles from "./InfoPedido.module.css";
import Inventory2Icon from '@mui/icons-material/Inventory2';

const InfoPedido = ({item}) => {
  if (!item) {
    return null;
  }
  const productoNombre = typeof item.producto === 'string'
      ? item.producto
      : item.producto?.nombre || item.producto?.titulo || 'Producto sin nombre';

  const productoDescripcion = typeof item.producto === 'object'
      ? item.producto?.descripcion || ''
      : '';

  const productoId = typeof item.producto === 'object'
      ? item.producto?.id || ''
      : '';

  return (
      <div className={styles.card}>
        <div className={styles.iconBox}>
          <Inventory2Icon className={styles.icon}/>
        </div>

        <div className={styles.info}>
          <h4 className={styles.title}>{productoNombre}</h4>
          {productoDescripcion && (
              <p className={styles.descripcion}>{productoDescripcion}</p>
          )}
          <div className={styles.tags}>
            {item.producto?.categoria && (
                <span className={styles.categoria}>{item.producto.categoria}</span>
            )}
            {productoId && (
                <span className={styles.id}>ID: {productoId}</span>
            )}
          </div>
        </div>

        <div className={styles.detallePrecio}>
          <div>
            <p className={styles.texto}>Cantidad: {item.cantidad || 0}</p>
            <p className={styles.texto}>
              Precio unitario: $
              {(item.precioUnitario || 0).toLocaleString("es-AR", {
                minimumFractionDigits: 2,
              })}
            </p>
          </div>
          <p className={styles.total}>
            $
            {(item.subtotal || 0).toLocaleString("es-AR", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>
      </div>
  );
};

export default InfoPedido;
