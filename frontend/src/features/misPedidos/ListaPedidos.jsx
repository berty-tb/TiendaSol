import styles from "./ListadoProductos.module.css"
import CardPedido from "../../components/CardPedido"

const ListaPedidos = ({pedidos}) => {
    return (
        <div>
        <div className="header-lista">
            <h1 className="titulo-principal">Mis Pedidos</h1>
            <p className="subtitulo">Gestiona y revisa el estado de tus órdenes</p>
        </div>

        <div className="grid-pedidos">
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