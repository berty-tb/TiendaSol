import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/axios";
import { useUser } from "../../context/UserContext";
import { useCart } from "../../context/CartContext";

/**
 * SelectAddress
 * - Lista las direcciones del usuario (GET /usuarios/:id/direcciones)
 * - Permite crear una nueva dirección (POST /usuarios/:id/direcciones)
 * - Al confirmar envía el carrito al backend (POST /checkout) usando la dirección seleccionada
 *
 * Nota: este componente asume que `api` (services/axios) ya añade el Authorization header
 *       a través de un interceptor (token guardado en localStorage).
 */
export default function SelectAddress() {
  const navigate = useNavigate();
  const { user } = useUser();
  const userId = user?._id || user?.id;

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
    pais: "Argentina",
    lat: null,
    lon: null,
  });

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }
    fetchAddresses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  async function handleCreateAddress(e) {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      // Forzamos usuario desde el server-side (no confiar en client)
      const payload = { ...form, usuario: userId };
      const resp = await api.post(`/usuarios/${userId}/direcciones`, payload);
      const created = resp.data;
      // Refrescar lista y preseleccionar la nueva dirección
      await fetchAddresses();
      setSelectedId(created._id || created.id || "");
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
      // Mapear items al formato esperado por el backend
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

      // backend devuelve { mensaje, pedidos: [...] } o similar
      const pedidos = resp.data?.pedidos || resp.data || [];
      setOrdersResult(pedidos);

      // Vaciar carrito local solo si la creación fue exitosa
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

  function handleBackToCart() {
    navigate("/cart");
  }

  // Si ya se generaron pedidos mostramos la confirmación
  if (ordersResult) {
    return (
        <main style={{ padding: 16 }}>
          <section>
            <h1>Pedidos generados</h1>
            <p role="status" aria-live="polite">Se generaron {ordersResult.length} pedido(s).</p>

            {ordersResult.map((pedido) => (
                <article key={pedido.id} style={{ marginBottom: 16, border: "1px solid #eee", padding: 12, borderRadius: 8 }}>
                  <h2>Pedido: {pedido.id}</h2>
                  <p><strong>Vendedor:</strong> {pedido.vendedor || pedido.vendedorId || "—"}</p>

                  <h3>Dirección de entrega</h3>
                  <address>
                    {pedido.direccionEntrega?.calle ?? "Dirección registrada"}
                    <br />
                    {pedido.direccionEntrega?.ciudad ?? ""}
                  </address>

                  <h3>Items</h3>
                  <ul>
                    {pedido.items.map((it, idx) => (
                        <li key={idx}>
                          {it.cantidad} x {it.producto || it.title} —{" "}
                          {(it.precioUnitario ?? it.price)?.toLocaleString?.("es-AR", { style: "currency", currency: "ARS" }) ?? ""}
                        </li>
                    ))}
                  </ul>

                  <div>
                    <strong>Total pedido:</strong>{" "}
                    <strong>{(pedido.total ?? 0).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</strong>
                  </div>
                </article>
            ))}

            <div style={{ marginTop: 16 }}>
              <button className="btn" onClick={() => navigate("/")}>Volver al inicio</button>
            </div>
          </section>
        </main>
    );
  }

  // UI principal: selección/creación de dirección + resumen lateral
  return (
      <main style={{ padding: 16 }}>
        <header>
          <h1>Elegir dirección de entrega</h1>
          <p>Seleccioná una de tus direcciones o creá una nueva</p>
        </header>

        <div style={{ display: "flex", gap: 24, marginTop: 16, alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <section style={{ marginBottom: 20 }}>
              <h2>Direcciones</h2>
              {loading && <p>Cargando direcciones…</p>}
              {error && <p style={{ color: "red" }}>{error}</p>}
              {!loading && addresses.length === 0 && <p>No tenés direcciones guardadas.</p>}
              <ul style={{ listStyle: "none", padding: 0 }}>
                {addresses.map((d) => (
                    <li
                        key={d._id || d.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          padding: 8,
                          borderBottom: "1px solid #eee",
                          alignItems: "center",
                        }}
                    >
                      <div>
                        <div style={{ fontWeight: 600 }}>{d.calle} {d.altura}</div>
                        <div style={{ fontSize: 13 }}>{d.ciudad} - {d.provincia} ({d.codigoPostal})</div>
                      </div>
                      <div>
                        <label>
                          <input
                              type="radio"
                              name="address"
                              value={d._id || d.id}
                              checked={selectedId === (d._id || d.id)}
                              onChange={() => setSelectedId(d._id || d.id)}
                          />{" "}
                          Usar
                        </label>
                      </div>
                    </li>
                ))}
              </ul>
            </section>

            <section>
              <h2>Crear nueva dirección</h2>
              <form onSubmit={handleCreateAddress} style={{ display: "grid", gap: 8, maxWidth: 480 }}>
                <input name="calle" placeholder="Calle" value={form.calle} onChange={onChangeField} required />
                <input name="altura" placeholder="Altura" value={form.altura} onChange={onChangeField} required />
                <input name="piso" placeholder="Piso" value={form.piso} onChange={onChangeField} />
                <input name="departamento" placeholder="Departamento" value={form.departamento} onChange={onChangeField} />
                <input name="codigoPostal" placeholder="Código Postal" value={form.codigoPostal} onChange={onChangeField} />
                <input name="ciudad" placeholder="Ciudad" value={form.ciudad} onChange={onChangeField} required />
                <input name="provincia" placeholder="Provincia" value={form.provincia} onChange={onChangeField} required />
                <input name="pais" placeholder="País" value={form.pais} onChange={onChangeField} required />
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn" type="submit" disabled={creating}>{creating ? "Creando…" : "Crear dirección"}</button>
                  <button type="button" className="btn" onClick={fetchAddresses}>Refrescar</button>
                </div>
              </form>
            </section>
          </div>

          <aside style={{ width: 320 }}>
            <div style={{ border: "1px solid #eee", padding: 12, borderRadius: 8 }}>
              <h3>Resumen del pedido</h3>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Subtotal</span>
                <strong>{(totalPrice ?? 0).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Envío</span>
                <strong>{(totalPrice > 0 ? 1200 : 0).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>IVA (21%)</span>
                <strong>{Math.round((totalPrice ?? 0) * 0.21).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</strong>
              </div>
              <hr />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                <span>Total</span>
                <strong>{((totalPrice ?? 0) + (totalPrice > 0 ? 1200 : 0) + Math.round((totalPrice ?? 0) * 0.21)).toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</strong>
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <button
                    className="btn primary"
                    onClick={handlePlaceOrder}
                    disabled={placing || !selectedId || (cartItems?.length === 0)}
                >
                  {placing ? "Procesando…" : "Confirmar pedido"}
                </button>
                <button className="btn" onClick={handleBackToCart} disabled={placing}>Volver</button>
              </div>

              {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}
            </div>
          </aside>
        </div>
      </main>
  );
}