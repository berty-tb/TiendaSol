import styles from "./ItemProducto.module.css";

import Inventory2Icon from '@mui/icons-material/Inventory2';

const ItemProducto = ({ item }) => {
  return (
    <div className={styles.card}>
      <div className={styles.iconBox}>
        <Inventory2Icon className={styles.icon} />
      </div>

      <div className={styles.info}>
        <h4 className={styles.title}>{item.producto.nombre}</h4>
        <p className={styles.descripcion}>{item.producto.descripcion}</p>
        <div className={styles.tags}>
          <span className={styles.categoria}>{item.producto.categoria}</span>
          <span className={styles.id}>ID: {item.producto.id}</span>
        </div>
      </div>

      <div className={styles.detallePrecio}>
        <div>
          <p className={styles.texto}>Cantidad: {item.cantidad}</p>
          <p className={styles.texto}>
            Precio unitario: $
            {item.precioUnitario.toLocaleString("es-AR", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>
        <p className={styles.total}>
          $
          {item.subtotal.toLocaleString("es-AR", {
            minimumFractionDigits: 2,
          })}
        </p>
      </div>
    </div>
  );
};

export default ItemProducto;
