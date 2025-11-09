import React, { useState } from "react";
import styles from "./Checkout.module.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/CartContext";
import * as cartService from "../../services/cartService";
import { useUser } from "../../hooks/UserContext";

const SHIPPING_ADDRESS = {
  name: "Juan Pérez",
  street: "Av. Siempre Viva 742",
  city: "Córdoba",
  province: "Córdoba",
  zip: "5000",
  country: "Argentina",
};

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeItem, subtotal, clear } = useCart();
  let userContext;
  try {
    userContext = useUser();
  } catch (e) {
    userContext = null;
  }
  const currentUserId = userContext?.user?._id || userContext?.user?.id || undefined;

  const [loading, setLoading] = useState(false);
  const [placingError, setPlacingError] = useState(null);
  const [ordersResult, setOrdersResult] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [agreeTerms, setAgreeTerms] = useState(true);

  function formatMoney(n) {
    return n.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
  }

  async function handlePlaceOrder(e) {
    e.preventDefault();
    setPlacingError(null);

    if (!cart || cart.length === 0) {
      setPlacingError("El carrito está vacío.");
      return;
    }
    if (!agreeTerms) {
      setPlacingError("Debe aceptar los términos para continuar.");
      return;
    }

    setLoading(true);

    const itemsPayload = cart.map((it) => ({
      id: it.id,
      title: it.title,
      price: it.price,
      quantity: it.quantity,
      seller: it.seller,
    }));

    try {
      const resp = await cartService.confirmCart({
        comprador: currentUserId,
        direccion: SHIPPING_ADDRESS,
        items: itemsPayload,
      });

      const pedidos = resp.pedidos || [];
      setOrdersResult(pedidos);

      await clear();
    } catch (err) {
      console.error("Checkout.handlePlaceOrder error:", err);
      const backendMsg = err?.response?.data?.error || err?.response?.data?.mensaje;
      if (backendMsg) setPlacingError(backendMsg);
      else setPlacingError(err.message || "Error procesando el pedido");
    } finally {
      setLoading(false);
    }
  }

  if (ordersResult) {
    return (
        <main className={styles.page}>
          <section className={styles.confirmation}>
            <h1>Pedidos generados</h1>
            <p role="status" aria-live="polite">Se generaron {ordersResult.length} pedido(s).</p>

            {ordersResult.map((pedido) => (
                <article key={pedido.id} className={styles.summaryBox} style={{ marginBottom: 16 }}>
                  <h2>Pedido: {pedido.id}</h2>
                  <p><strong>Vendedor:</strong> {pedido.vendedor}</p>
                  <p><strong>Método de pago:</strong> {pedido.paymentMethod || paymentMethod}</p>

                  <h3>Dirección de entrega</h3>
                  <address>
                    {pedido.direccionEntrega?.calle ?? SHIPPING_ADDRESS.street}
                    <br />
                    {pedido.direccionEntrega?.ciudad ?? SHIPPING_ADDRESS.city} - {pedido.direccionEntrega?.provincia ?? SHIPPING_ADDRESS.province}
                  </address>

                  <h3>Items</h3>
                  <ul className={styles.itemList}>
                    {pedido.items.map((it, idx) => (
                        <li key={idx} className={styles.item}>
                          <div className={styles.itemTitle}>{it.producto ?? it.title}</div>
                          <div className={styles.itemMeta}>
                            {it.cantidad ?? it.quantity} x {formatMoney(it.precioUnitario ?? it.price)} =
                            {" "}<strong>{formatMoney((it.precioUnitario ?? it.price) * (it.cantidad ?? it.quantity))}</strong>
                          </div>
                        </li>
                    ))}
                  </ul>

                  <div className={styles.rowTotal}>
                    <strong>Total pedido:</strong>
                    <strong>{formatMoney(pedido.total ?? pedido.calcularTotal?.() ?? 0)}</strong>
                  </div>
                </article>
            ))}

            <div className={styles.actionsRow}>
              <button className="btn" onClick={() => navigate("/")}>Volver al inicio</button>
            </div>
          </section>
        </main>
    );
  }

  return (
      <main className={styles.page}>
        <header className={styles.header}>
          <h1>Procesar pago</h1>
          <p className={styles.subtitle}>Revise y confirme su pedido antes de pagar</p>
        </header>

        <form className={styles.grid} onSubmit={handlePlaceOrder} aria-describedby="order-help">
          <section className={styles.section}>
            <h2>Dirección de entrega</h2>
            <div className={styles.addressBox}>
              <p><strong>{SHIPPING_ADDRESS.name}</strong></p>
              <p>{SHIPPING_ADDRESS.street}</p>
              <p>{SHIPPING_ADDRESS.city} - {SHIPPING_ADDRESS.province} ({SHIPPING_ADDRESS.zip})</p>
              <p>{SHIPPING_ADDRESS.country}</p>
              <p className={styles.note}>(Dirección hardcodeada; en bonus se puede editar)</p>
            </div>
          </section>

          <section className={styles.section}>
            <h2>Productos</h2>
            {(!cart || cart.length === 0) ? (
                <div className={styles.emptyCart}>
                  <p>Su carrito está vacío.</p>
                  <button type="button" className="btn" onClick={() => navigate("/")}>Volver a la tienda</button>
                </div>
            ) : (
                <ul className={styles.itemList} aria-live="polite">
                  {cart.map((it) => (
                      <li key={it.id} className={styles.item}>
                        <div className={styles.itemLeft}>
                          {it.imageUrl ? <img src={it.imageUrl} alt={it.title} className={styles.thumb} /> : <div className={styles.thumbPlaceholder}>📦</div>}
                          <div>
                            <div className={styles.itemTitle}>{it.title}</div>
                            <div className={styles.itemSeller}>Vendedor: {it.seller || "—"}</div>
                          </div>
                        </div>

                        <div className={styles.itemRight}>
                          <label className={styles.qtyLabel}>
                            Cant.
                            <input aria-label={`Cantidad de ${it.title}`} type="number" min="1"
                                   value={it.quantity}
                                   onChange={(e) => updateQuantity(it.id, e.target.value)}
                                   className={styles.qtyInput} />
                          </label>

                          <div className={styles.itemPrice}>{formatMoney(it.price)}</div>

                          <button type="button" className={styles.removeBtn} onClick={() => removeItem(it.id)}>
                            Eliminar
                          </button>
                        </div>
                      </li>
                  ))}
                </ul>
            )}
          </section>

          <aside className={styles.aside}>
            <div className={styles.summaryBox}>
              <h2>Resumen</h2>
              <div className={styles.row}><span>Subtotal</span><span>{formatMoney(subtotal)}</span></div>
              <div className={styles.row}><span>Envío</span><span>{formatMoney(subtotal > 0 ? 1200 : 0)}</span></div>
              <div className={styles.row}><span>IVA (21%)</span><span>{formatMoney(Math.round(subtotal * 0.21))}</span></div>
              <div className={styles.rowTotal}><strong>Total</strong><strong>{formatMoney(subtotal + (subtotal > 0 ? 1200 : 0) + Math.round(subtotal * 0.21))}</strong></div>
            </div>

            <fieldset className={styles.paymentBox}>
              <legend>Método de pago</legend>
              <label className={styles.paymentOption}><input type="radio" name="payment" value="card" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} /> Tarjeta</label>
              <label className={styles.paymentOption}><input type="radio" name="payment" value="cash" checked={paymentMethod === "cash"} onChange={() => setPaymentMethod("cash")} /> Pago contra entrega</label>
              <p className={styles.small}>En esta etapa no procesamos pagos reales.</p>
            </fieldset>

            <label className={styles.terms}>
              <input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} /> Acepto términos y condiciones
            </label>

            <div className={styles.actionsRow}>
              <button className="btn primary" type="submit" disabled={loading || !cart.length}>{loading ? "Procesando…" : "Confirmar"}</button>
              <button type="button" className="btn" onClick={() => navigate("/")} disabled={loading}>Cancelar</button>
            </div>

            <div id="order-help" className={styles.helpText} aria-live="polite">{placingError && <p className={styles.error}>{placingError}</p>}</div>
          </aside>
        </form>
      </main>
  );
};

export default Checkout;