import styles from "./ListaPedidos.module.css"
import CardPedido from "../../components/cardPedido/CardPedido"
import {motion} from "framer-motion";
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

const ListaPedidos = ({pedidos, onVerDetalle}) => {
  if (!pedidos || pedidos.length === 0) {
    return (
        <div className={styles.emptyState}>
          <ShoppingBagOutlinedIcon sx={{fontSize: 80, color: '#d1d5db', mb: 2}}/>
          <h2 className={styles.emptyTitle}>No tienes pedidos aún</h2>
          <p className={styles.emptyText}>Cuando realices tu primer pedido, aparecerá aquí</p>
        </div>
    );
  }

  return (
      <div>
        <div className={styles.headerLista}>
          <h1 className={styles.tituloPrincipal}>Mis Pedidos</h1>
          <p className={styles.subtitulo}>Gestiona y revisa el estado de tus órdenes</p>
        </div>

        <div className={styles.gridPedidos}>
          {pedidos.map((pedido, index) => (
              <motion.div
                  key={pedido.id || index}
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.3, delay: index * 0.1}}
              >
                <CardPedido
                    pedido={pedido}
                    onVerDetalle={onVerDetalle}
                />
              </motion.div>
          ))}
        </div>
      </div>
  )
}

export default ListaPedidos;