import styles from "./ListaProductos.module.css"
import CardPedido from "../../components/CardPedido"

const ListaPedidos = ({pedidos, onVerDetalle}) => {
    return (
        <div>
        <div className={styles.header-lista}>
            <h1 className={styles.titulo-principal}>Mis Pedidos</h1>
            <p className={styles.subtitulo}>Gestiona y revisa el estado de tus órdenes</p>
        </div>

        <div className={styles.grid-pedidos}>
            {pedidos.map((pedido) => (
            <CardPedido 
                key={pedido.id} 
                pedido={pedido} 
                onVerDetalle={onVerDetalle}
            />
            ))}
        </div>
        </div>
    )
}

export default ListaPedidos;