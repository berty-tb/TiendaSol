import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../features/selectAddress/SelectAddress.module.css";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ReceiptIcon from "@mui/icons-material/Receipt";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import HomeIcon from "@mui/icons-material/Home";

export default function OrderConfirmation({ orders = [], onDone }) {
  const navigate = useNavigate();

  const handleDone = () => {
    if (typeof onDone === "function") return onDone();
    navigate("/");
  };

  return (
      <main className={styles.page}>
        <div className={styles.confirmationContainer}>
          <section className={styles.confirmation}>
            <div className={styles.confirmationHeader}>
              <div className={styles.successIconWrapper}>
                <CheckCircleOutlineIcon className={styles.successIcon} />
              </div>
              <h1 className={styles.confirmationTitle}>¡Pedidos generados exitosamente!</h1>
              <p className={styles.confirmationSubtitle} role="status" aria-live="polite">
                Se generaron {orders.length} pedido(s). Recibirás un email de confirmación próximamente.
              </p>
            </div>

            <div className={styles.ordersGrid}>
              {orders.map((pedido) => {
                const subtotal = pedido.total ?? 0;
                const envio = subtotal > 0 ? 1200 : 0;
                const iva = Math.round(subtotal * 0.21);
                const totalConEnvioYIva = subtotal + envio + iva;

                return (
                    <article key={pedido.id} className={styles.orderCard}>
                      <div className={styles.orderCardHeader}>
                        <ReceiptIcon className={styles.orderIcon} />
                        <h2 className={styles.orderCardTitle} title={pedido.id}>
                          Pedido #{pedido.id}
                        </h2>
                      </div>

                      <div className={styles.orderCardSection}>
                        <p className={styles.orderCardLabel}>Vendedor</p>
                        <p className={styles.orderCardValue}>{pedido.vendedor?.nombre || "Desconocido"}</p>
                      </div>

                      <div className={styles.orderCardSection}>
                        <div className={styles.orderCardLabel}>
                          <LocalShippingIcon className={styles.sectionIcon} />
                          Dirección de entrega
                        </div>
                        <address className={styles.orderAddress}>
                          {pedido.direccionEntrega?.calle ? (
                              <>
                                {pedido.direccionEntrega.calle} {pedido.direccionEntrega.altura}
                                {pedido.direccionEntrega.piso && `, Piso ${pedido.direccionEntrega.piso}`}
                                {pedido.direccionEntrega.departamento && `, Dto. ${pedido.direccionEntrega.departamento}`}
                              </>
                          ) : (
                              "Dirección registrada"
                          )}
                        </address>
                      </div>

                      <div className={styles.orderCardSection}>
                        <p className={styles.orderCardLabel}>Items</p>
                        <ul className={styles.orderItemsList}>
                          {pedido.items.map((it, idx) => (
                              <li key={idx} className={styles.orderItem}>
                                <span className={styles.orderItemQuantity}>{it.cantidad}x</span>
                                <span className={styles.orderItemName}>
                            {
                                (it.producto && (it.producto.titulo || it.producto.title || it.producto.nombre))
                                || it.title
                                || it.producto
                                || "Producto desconocido"
                            }
                          </span>
                                <span className={styles.orderItemPrice}>
                            {(it.precioUnitario ?? it.price)?.toLocaleString?.("es-AR", { style: "currency", currency: "ARS" }) ?? ""}
                          </span>
                              </li>
                          ))}
                        </ul>
                      </div>

                      <div className={styles.orderCardSummary}>
                        <div className={styles.orderSummaryRow}>
                          <span className={styles.orderSummaryLabel}>Subtotal</span>
                          <span className={styles.orderSummaryValue}>
                        {subtotal.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}
                      </span>
                        </div>
                        <div className={styles.orderSummaryRow}>
                          <span className={styles.orderSummaryLabel}>Envío</span>
                          <span className={styles.orderSummaryValue}>
                        {envio.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}
                      </span>
                        </div>
                        <div className={styles.orderSummaryRow}>
                          <span className={styles.orderSummaryLabel}>IVA (21%)</span>
                          <span className={styles.orderSummaryValue}>
                        {iva.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}
                      </span>
                        </div>
                      </div>

                      <div className={styles.orderCardTotal}>
                        <span className={styles.orderTotalLabel}>Total pedido</span>
                        <strong className={styles.orderTotalValue}>
                          {totalConEnvioYIva.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}
                        </strong>
                      </div>
                    </article>
                );
              })}
            </div>

            <div className={styles.confirmationActions}>
              <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleDone}>
                <HomeIcon className={styles.btnIcon} />
                Volver al inicio
              </button>
            </div>
          </section>
        </div>
      </main>
  );
}