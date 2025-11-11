import React, { useEffect, useState } from "react";
import { useLocation, useSearchParams, useNavigate } from "react-router-dom";
import api from "../../services/axios";
import OrderConfirmation from "../../components/orderConfirmation/OrderConfirmation";
import styles from "../selectAddress/SelectAddress.module.css";

export default function ConfirmationPage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const statePedidos = location?.state?.pedidos ?? null;
  const [orders, setOrders] = useState(statePedidos);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (orders && orders.length > 0) return;

    const idsParam = searchParams.get("ids");
    if (!idsParam) {
      setError("No hay información de pedidos para mostrar.");
      return;
    }

    const ids = idsParam.split(",").map((s) => s.trim()).filter(Boolean);
    if (ids.length === 0) {
      setError("No se encontraron ids de pedidos válidos en la URL.");
      return;
    }

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const resp = await api.get(`/pedidos?ids=${ids.join(",")}`);
        setOrders(resp.data || []);
      } catch (err) {
        console.error("ConfirmationPage.fetchPedidos:", err);
        setError(err?.response?.data?.error || "No se pudieron cargar los pedidos.");
      } finally {
        setLoading(false);
      }
    })();
  }, [orders, searchParams]);

  if (loading) {
    return (
        <main className={styles.page}>
          <div style={{ padding: 32, textAlign: "center" }}>Cargando confirmación…</div>
        </main>
    );
  }

  if (error) {
    return (
        <main className={styles.page}>
          <div style={{ padding: 32, textAlign: "center" }}>
            <p>{error}</p>
            <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => navigate("/")}>
              Volver al inicio
            </button>
          </div>
        </main>
    );
  }

  if (!orders || orders.length === 0) {
    return (
        <main className={styles.page}>
          <div style={{ padding: 32, textAlign: "center" }}>
            <p>No se encontraron pedidos.</p>
            <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => navigate("/")}>
              Volver al inicio
            </button>
          </div>
        </main>
    );
  }

  return <OrderConfirmation orders={orders} onDone={() => navigate("/")} />;
}