import styles from "./MisPedidos.module.css";
import Header from "../../components/header/Header.jsx";
import Footer from "../../components/footer/Footer.jsx";
import {useState} from "react";
import {Box, CircularProgress, Container, Typography, Button} from "@mui/material";
import DetallePedido from "./DetallePedido.jsx";
import ListaPedidos from "./ListaPedidos.jsx";
import {usePedidos} from "../../hooks/usePedidos";
import {useNavigate} from "react-router-dom";

const MisPedidos = () => {
  const [vistaActual, setVistaActual] = useState("lista");
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const {pedidos, loading, error} = usePedidos();
  const navigate = useNavigate();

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
      <>
      <Header/>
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
      <Footer/>
    </>
    );
  }

  if (error) {
    console.log('🚨 Mostrando pantalla de error:', error);
    const isAuthError = error.includes('401') || error.includes('403') || error.includes('autenticación') || error.includes('token') || error.includes('Token inválido') || error.includes('expirado');
    const isNetworkError = error.includes('Network Error') || error.includes('ERR_CONNECTION');

    return (
      <>
      <Header/>
        <div className={styles.bodyPedidos}>
          <Container maxWidth="md">
            <Box sx={{
              textAlign: "center",
              p: 4,
              backgroundColor: "white",
              borderRadius: "var(--radius-xl)",
              boxShadow: "var(--shadow-lg)",
              border: "1px solid var(--color-border)",
              mt: 4,
            }}>
              <Typography variant="h5" sx={{
                mb: 2,
                color: "var(--color-accent)",
                fontWeight: "var(--font-weight-bold)",
                fontFamily: "var(--font-family-base)"
              }}>
                {isAuthError ? '🔒 Sesión no válida' : isNetworkError ? '🌐 Error de conexión' : '❌ Error al cargar pedidos'}
              </Typography>

              <Typography sx={{
                mb: 3,
                color: "var(--color-text-secondary)",
                fontFamily: "var(--font-family-base)"
              }}>
                {error}
              </Typography>

              {isAuthError && (
                <Typography sx={{
                  mb: 3,
                  color: "var(--color-text-secondary)",
                  fontSize: "0.9rem",
                  fontFamily: "var(--font-family-base)"
                }}>
                  Por favor, inicia sesión nuevamente para ver tus pedidos.
                </Typography>
              )}

              {isNetworkError && (
                <Typography sx={{
                  mb: 3,
                  color: "var(--color-text-secondary)",
                  fontSize: "0.9rem",
                  fontFamily: "var(--font-family-base)"
                }}>
                  Verifica tu conexión a internet o que el servidor esté corriendo.
                </Typography>
              )}

              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  onClick={() => window.location.reload()}
                  sx={{
                    background: 'linear-gradient(135deg, var(--color-gradient-start), var(--color-gradient-end))',
                    color: 'white',
                    fontWeight: 'var(--font-weight-bold)',
                    fontFamily: 'var(--font-family-base)',
                    padding: 'var(--spacing-sm) var(--spacing-lg)',
                    borderRadius: 'var(--radius-lg)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #FF8C00, #FFA500)',
                    }
                  }}
                >
                  🔄 Reintentar
                </Button>

                <Button
                  variant="outlined"
                  onClick={() => navigate(isAuthError ? '/login' : '/')}
                  sx={{
                    borderColor: 'var(--color-accent)',
                    color: 'var(--color-accent)',
                    fontWeight: 'var(--font-weight-bold)',
                    fontFamily: 'var(--font-family-base)',
                    padding: 'var(--spacing-sm) var(--spacing-lg)',
                    borderRadius: 'var(--radius-lg)',
                    borderWidth: '2px',
                    '&:hover': {
                      borderColor: 'var(--color-accent)',
                      backgroundColor: 'rgba(255, 107, 53, 0.08)',
                      borderWidth: '2px',
                    }
                  }}
                >
                  {isAuthError ? '🔐 Iniciar Sesión' : '🏠 Ir al Inicio'}
                </Button>
              </Box>
            </Box>
          </Container>
        </div>
        <Footer/>
    </>
    );
  }

  return (
    <>
      <Header/>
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
      <Footer/>
    </>
  );
};

export default MisPedidos;
