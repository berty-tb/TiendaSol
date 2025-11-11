// src/pages/MisPedidos/hooks/usePedidos.js
import {useEffect, useState} from 'react';
import PedidosService from '../services/PedidoService';

export const usePedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        setLoading(true);
        const data = await PedidosService.getAll();

        const pedidosMapeados = (Array.isArray(data) ? data : []).map(pedido => ({
          ...pedido,
          fecha: pedido.fechaCreacion ? new Date(pedido.fechaCreacion) : new Date(),
          calcularTotal: () => pedido.total || 0,
          comprador:
              typeof pedido.comprador === 'object'
                  ? pedido.comprador.nombre || pedido.comprador.email || 'Usuario'
                  : pedido.comprador,
          direccionDeEntrega:
              typeof pedido.direccionEntrega === 'object'
                  ? `${pedido.direccionEntrega.calle} ${pedido.direccionEntrega.altura}, ${pedido.direccionEntrega.ciudad}`
                  : pedido.direccionEntrega || 'No especificada',
          items: pedido.items?.map(item => ({
            ...item,
            producto:
                typeof item.producto === 'string'
                    ? {nombre: item.producto, descripcion: '', categoria: '', id: ''}
                    : item.producto,
          })) || [],
        }));

        setPedidos(pedidosMapeados);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || 'Error al obtener los pedidos');
      } finally {
        setLoading(false);
      }
    };

    fetchPedidos();
  }, []);

  return {pedidos, loading, error};
};
