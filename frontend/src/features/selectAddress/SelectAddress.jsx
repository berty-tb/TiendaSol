import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/axios";
import { useUser } from "../../context/UserContext";
import { useCart } from "../../context/CartContext";
import styles from "./SelectAddress.module.css";
import { CircularProgress } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AddLocationIcon from "@mui/icons-material/AddLocation";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RefreshIcon from "@mui/icons-material/Refresh";
import HomeIcon from "@mui/icons-material/Home";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ReceiptIcon from "@mui/icons-material/Receipt";
import PlaceIcon from "@mui/icons-material/Place";
import MapSelector from "../../components/mapSelector/MapSelector";

export default function SelectAddress() {
  const navigate = useNavigate();
  const { user } = useUser();
  const userId = user?._id || user?.id;
  const DEFAULT_COORDINATES = [-34.6037, -58.3816];

  const { items: cartItems, totalPrice, clearCart } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState(null);
  const [ordersResult, setOrdersResult] = useState(null);

  const [form, setForm] = useState({
    calle: "",
    altura: "",
    piso: "",
    departamento: "",
    codigoPostal: "",
    ciudad: "",
    provincia: "",
    pais: "",
    lat: DEFAULT_COORDINATES[0],
    lon: DEFAULT_COORDINATES[1],
  });
  
  const [mapPosition, setMapPosition] = useState(null);
  const [mapKey, setMapKey] = useState(0);

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }
    fetchAddresses();
  }, [userId]);

  async function fetchAddresses() {
    setLoading(true);
    setError(null);
    try {
      const resp = await api.get(`/usuarios/${userId}/direcciones`);
      const list = resp.data || [];
      setAddresses(list);
      if (list.length > 0) setSelectedId(list[0]._id || list[0].id);
    } catch (err) {
      console.error("SelectAddress.fetchAddresses:", err);
      setError("No se pudieron cargar las direcciones.");
    } finally {
      setLoading(false);
    }
  }

  function onChangeField(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function handleMapChange(coordinates) {
    if (coordinates) {
      setForm((s) => ({ ...s, lat: coordinates.lat, lon: coordinates.lng }));
      setMapPosition([coordinates.lat, coordinates.lng]);
    } else {
      setForm((s) => ({ ...s, lat: null, lon: null }));
      setMapPosition(null);
    }
  }

  async function handleCreateAddress(e) {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      const payload = { ...form, usuario: userId };
      const resp = await api.post(`/usuarios/${userId}/direcciones`, payload);
      const created = resp.data;
      await fetchAddresses();
      setSelectedId(created._id || created.id || "");
      setForm({
        calle: "",
        altura: "",
        piso: "",
        departamento: "",
        codigoPostal: "",
        ciudad: "",
        provincia: "",
        pais: "",
        lat: null,
        lon: null,
      });
      setMapPosition(null);
      setMapKey((prev) => prev + 1);
    } catch (err) {
      console.error("SelectAddress.handleCreateAddress:", err);
      const msg = err?.response?.data?.error || err?.response?.data?.mensaje || "Error creando dirección";
      setError(msg);
    } finally {
      setCreating(false);
    }
  }

  async function handlePlaceOrder() {
    setError(null);

    if (!selectedId) {
      setError("Seleccione una dirección para continuar.");
      return;
    }
    if (!cartItems || cartItems.length === 0) {
      setError("El carrito está vacío.");
      return;
    }

    setPlacing(true);
    try {
      const itemsPayload = cartItems.map((it) => ({
        producto: it.productId,
        cantidad: it.quantity,
      }));

      const payload = {
        comprador: userId,
        moneda: "ARS",
        direccionEntrega: selectedId,
        items: itemsPayload,
      };

      const resp = await api.post("/checkout", payload);
      const pedidos = resp.data?.pedidos || resp.data || [];
      setOrdersResult(pedidos);

      clearCart();
    } catch (err) {
      console.error("SelectAddress.handlePlaceOrder:", err);
      const status = err?.response?.status;
      const body = err?.response?.data;
      if (status === 409) setError(body?.error || "Stock insuficiente para alguno de los ítems.");
      else if (status === 400) setError(body?.error || "Solicitud inválida al servidor.");
      else setError(err.message || "Error procesando el pedido");
    } finally {
      setPlacing(false);
    }
  }

  function handleBack() {
    navigate("/");
  }

  if (ordersResult) {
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
                  Se generaron {ordersResult.length} pedido(s). Recibirás un email de confirmación próximamente.
                </p>
              </div>

              <div className={styles.ordersGrid}>
                {ordersResult.map((pedido) => {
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
                <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => navigate("/")}>
                  <HomeIcon className={styles.btnIcon} />
                  Volver al inicio
                </button>
              </div>
            </section>
          </div>
        </main>
    );
  }

  return (
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.header}>
            <div className={styles.headerContent}>
              <LocationOnIcon className={styles.headerIcon} />
              <div>
                <h1 className={styles.headerTitle}>Elegir dirección de entrega</h1>
                <p className={styles.headerSubtitle}>Seleccioná una de tus direcciones o creá una nueva</p>
              </div>
            </div>
          </header>

          {error && (
            <div className={styles.alert} role="alert" aria-live="assertive">
              <ErrorOutlineIcon className={styles.alertIcon} />
              <span>{error}</span>
            </div>
          )}

          <div className={styles.grid}>
            <div className={styles.left}>
              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <LocationOnIcon className={styles.sectionIcon} />
                  <h2 className={styles.sectionTitle}>Direcciones guardadas</h2>
                </div>
                
                {loading ? (
                  <div className={styles.loadingContainer}>
                    <CircularProgress size={32} />
                    <p className={styles.loadingText}>Cargando direcciones…</p>
                  </div>
                ) : addresses.length === 0 ? (
                  <div className={styles.emptyState}>
                    <LocationOnIcon className={styles.emptyStateIcon} />
                    <p className={styles.emptyStateText}>No tenés direcciones guardadas.</p>
                    <p className={styles.emptyStateSubtext}>Creá una nueva dirección más abajo.</p>
                  </div>
                ) : (
                  <ul className={styles.itemList}>
                    {addresses.map((d) => {
                      const isSelected = selectedId === (d._id || d.id);
                      return (
                        <li 
                          key={d._id || d.id} 
                          className={`${styles.item} ${isSelected ? styles.itemSelected : ''}`}
                          onClick={() => setSelectedId(d._id || d.id)}
                        >
                          <div className={styles.itemRadio}>
                            <input
                              type="radio"
                              name="address"
                              value={d._id || d.id}
                              checked={isSelected}
                              onChange={() => setSelectedId(d._id || d.id)}
                              className={styles.radioInput}
                            />
                            {isSelected && <CheckCircleIcon className={styles.radioCheck} />}
                          </div>
                          <div className={styles.itemInfo}>
                            <div className={styles.itemTitle}>
                              {d.calle} {d.altura}
                              {d.piso && `, Piso ${d.piso}`}
                              {d.departamento && `, Dto. ${d.departamento}`}
                            </div>
                            <div className={styles.itemMeta}>
                              {d.ciudad} - {d.provincia}
                              {d.codigoPostal && ` (${d.codigoPostal})`}
                            </div>
                          </div>
                          {isSelected && (
                            <div className={styles.itemBadge}>
                              <CheckCircleIcon className={styles.badgeIcon} />
                              Seleccionada
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHeader}>
                  <AddLocationIcon className={styles.sectionIcon} />
                  <h2 className={styles.sectionTitle}>Crear nueva dirección</h2>
                </div>
                <form onSubmit={handleCreateAddress} className={styles.form} noValidate>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <input 
                        name="calle" 
                        placeholder="Calle" 
                        value={form.calle} 
                        onChange={onChangeField} 
                        required 
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formField}>
                      <input 
                        name="altura" 
                        placeholder="Altura" 
                        value={form.altura} 
                        onChange={onChangeField} 
                        required 
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <input 
                        name="piso" 
                        placeholder="Piso (opcional)" 
                        value={form.piso} 
                        onChange={onChangeField} 
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formField}>
                      <input 
                        name="departamento" 
                        placeholder="Departamento (opcional)" 
                        value={form.departamento} 
                        onChange={onChangeField} 
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <input 
                        name="codigoPostal" 
                        placeholder="Código Postal" 
                        value={form.codigoPostal} 
                        onChange={onChangeField} 
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formField}>
                      <input 
                        name="ciudad" 
                        placeholder="Ciudad" 
                        value={form.ciudad} 
                        onChange={onChangeField} 
                        required 
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <input 
                        name="provincia" 
                        placeholder="Provincia" 
                        value={form.provincia} 
                        onChange={onChangeField} 
                        required 
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formField}>
                      <input 
                        name="pais" 
                        placeholder="País" 
                        value={form.pais} 
                        onChange={onChangeField} 
                        required 
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.mapSection}>
                    <div className={styles.mapSectionHeader}>
                      <PlaceIcon className={styles.mapSectionIcon} />
                      <label className={styles.mapSectionLabel}>
                        Seleccionar ubicación en el mapa
                      </label>
                    </div>
                    <p className={styles.mapSectionDescription}>
                      Hacé clic en el mapa o usá tu ubicación para marcar dónde se encuentra esta dirección.
                    </p>
                    <div className={styles.mapWrapper}>
                      <MapSelector
                        key={mapKey}
                        initialPosition={mapPosition}
                        onChange={handleMapChange}
                        className={styles.mapSelector}
                      />
                    </div>
                    {form.lat && form.lon && (
                      <div className={styles.mapCoordinates}>
                        <span className={styles.coordinatesLabel}>Coordenadas:</span>
                        <span className={styles.coordinatesValue}>
                          Lat: {form.lat.toFixed(6)}, Lon: {form.lon.toFixed(6)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className={styles.actionsRow}>
                    <button 
                      className={`${styles.btn} ${styles.btnPrimary}`} 
                      type="submit" 
                      disabled={creating}
                    >
                      {creating ? (
                        <>
                          <CircularProgress size={16} className={styles.btnSpinner} />
                          Creando…
                        </>
                      ) : (
                        <>
                          <AddLocationIcon className={styles.btnIcon} />
                          Crear dirección
                        </>
                      )}
                    </button>
                    <button 
                      type="button" 
                      className={`${styles.btn} ${styles.btnSecondary}`} 
                      onClick={fetchAddresses}
                      disabled={loading}
                    >
                      <RefreshIcon className={styles.btnIcon} />
                      Refrescar
                    </button>
                  </div>
                </form>
              </section>
            </div>

            <aside className={styles.aside}>
              <div className={styles.summaryBox}>
                <div className={styles.summaryHeader}>
                  <ShoppingCartCheckoutIcon className={styles.summaryIcon} />
                  <h3 className={styles.summaryTitle}>Resumen del pedido</h3>
                </div>
                <div className={styles.summaryContent}>
                  <div className={styles.row}>
                    <span className={styles.rowLabel}>Subtotal</span>
                    <span className={styles.rowValue}>{(totalPrice ?? 0).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</span>
                  </div>
                  <div className={styles.row}>
                    <span className={styles.rowLabel}>Envío</span>
                    <span className={styles.rowValue}>{(totalPrice > 0 ? 1200 : 0).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</span>
                  </div>
                  <div className={styles.row}>
                    <span className={styles.rowLabel}>IVA (21%)</span>
                    <span className={styles.rowValue}>{Math.round((totalPrice ?? 0) * 0.21).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</span>
                  </div>
                  <div className={styles.summaryDivider}></div>
                  <div className={styles.rowTotal}>
                    <span className={styles.rowTotalLabel}>Total</span>
                    <strong className={styles.rowTotalValue}>
                      {((totalPrice ?? 0) + (totalPrice > 0 ? 1200 : 0) + Math.round((totalPrice ?? 0) * 0.21)).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}
                    </strong>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <div className={styles.footerActions} role="region" aria-label="Acciones de checkout">
            <button 
              className={`${styles.btn} ${styles.btnSecondary}`} 
              onClick={handleBack} 
              disabled={placing}
            >
              <ArrowBackIcon className={styles.btnIcon} />
              Volver
            </button>
            <button
              className={`${styles.btn} ${styles.btnPrimary}`}
              onClick={handlePlaceOrder}
              disabled={placing || !selectedId || (cartItems?.length === 0)}
            >
              {placing ? (
                <>
                  <CircularProgress size={16} className={styles.btnSpinner} />
                  Procesando…
                </>
              ) : (
                <>
                  <ShoppingCartCheckoutIcon className={styles.btnIcon} />
                  Confirmar pedido
                </>
              )}
            </button>
          </div>
        </div>
      </main>
  );
}