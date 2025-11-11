import styles from "./MisPedidos.module.css"
import Footer2 from "../footer2/Footer2"
import Header from "../../components/header/Header"
import {useState, useEffect} from 'react';
import{CircularProgress, Container, Box, Typography} from '@mui/material';
import DetallePedido from "./DetallePedido.jsx";
import ListaPedidos from "./ListaPedidos.jsx";
import PedidoService from "../../services/PedidoService.js";

const MisPedidos = () => {
  const [vistaActual, setVistaActual] = useState('lista');
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  const verDetalle = (pedido) => {
    setPedidoSeleccionado(pedido);
    setVistaActual('detalle');
  };

  const volverALista = () => {
    setVistaActual('lista');
    setPedidoSeleccionado(null);
  };

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        const dataPedidos = await PedidosService.getAll();
        setPedidos(dataPedidos);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Error al intentar obtener los Pedidos"
        );
      } finally {
        setLoading(false);
      }
    };
    fetchPedidos();
  }, []);


  return (
    <>
    <Header />
    {loading ? (
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "60vh",
        }}>
          <CircularProgress />
          <Typography variant="body1" sx={{ mt: 2 }}>
            Cargando Pedidos...
          </Typography>
        </Box>
      ) : error ? (
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography color="error">{error}</Typography>
        </Box>
      ) : (
        <div className={styles.bodyPedidos}>
          <Container maxWidth="lg">
            <div className={styles.marginContainer}>
              {vistaActual === 'lista' ? (
                <ListaPedidos pedidos={pedidos} onVerDetalle={verDetalle} />
              ) : (
                <DetallePedido pedido={pedidoSeleccionado} onVolver={volverALista} />
              )}
            </div>
          </Container>
        </div>
      )}
    <Footer2/>
    </>
  );
};