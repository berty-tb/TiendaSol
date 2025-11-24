import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import OrderConfirmation from "../../components/orderConfirmation/OrderConfirmation";
import styles from "./ConfirmationPage.module.css";

export default function ConfirmationPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const orders = location?.state?.pedidos ?? null;

  if (!orders || orders.length === 0) {
    return (
        <main className={styles.page}>
          <div style={{ padding: 32, textAlign: "center" }}>
            <p>No hay información de pedidos para mostrar.</p>
            <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => navigate("/")}>
              Volver al inicio
            </button>
          </div>
        </main>
    );
  }

  return <OrderConfirmation orders={orders} onDone={() => navigate("/")} />;
}