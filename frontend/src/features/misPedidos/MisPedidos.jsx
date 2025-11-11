import styles from "./MisPedidos.module.css";
import {useState} from "react";
import {Box, CircularProgress, Container, Typography} from "@mui/material";
import DetallePedido from "./DetallePedido.jsx";
import ListaPedidos from "./ListaPedidos.jsx";
import {usePedidos} from "../../hooks/usePedidos";

const MisPedidos = () => {
  const [vistaActual, setVistaActual] = useState("lista");
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const {pedidos, loading, error} = usePedidos();

  const verDetalle = (pedido) => {
    setPedidoSeleccionado(pedido);
    setVistaActual("detalle");
  };

  const volverALista = () => {
    setPedidoSeleccionado(null);
    setVistaActual("lista");
  };

  if (loading) {
    return (
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
        }}>
          <CircularProgress/>
          <Typography variant="body1" sx={{mt: 2}}>
            Cargando pedidos...
          </Typography>
        </Box>
    );
  }

  if (error) {
    return (
        <Box sx={{
          textAlign: "center",
          mt: 4,
          p: 4,
          backgroundColor: "#fee2e2",
          borderRadius: "12px",
          maxWidth: "600px",
          margin: "4rem auto",
        }}>
          <Typography variant="h6" color="error" sx={{mb: 1}}>
            Error al cargar pedidos
          </Typography>
          <Typography color="error">{error}</Typography>
        </Box>
    );
  }

  return (
      <div className={styles.bodyPedidos}>
        <Container maxWidth="lg">
          <div className={styles.marginContainer}>
            {vistaActual === "lista" ? (
                <ListaPedidos pedidos={pedidos} onVerDetalle={verDetalle}/>
            ) : (
                <DetallePedido pedido={pedidoSeleccionado} onVolver={volverALista}/>
            )}
          </div>
        </Container>
      </div>
  );
};

export default MisPedidos;
