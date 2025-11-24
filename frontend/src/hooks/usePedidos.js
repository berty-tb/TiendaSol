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
        console.error('❌ ERROR al cargar pedidos:', err);
        console.error('❌ Error completo:', {
          message: err.message,
          response: err.response,
          status: err.response?.status,
          data: err.response?.data
        });

        setError(err.response?.data?.error || err.response?.data?.message || err.message || 'Error al obtener los pedidos');
        setPedidos([]);
      } finally {
        setLoading(false);
        //console.log('✅ Carga de pedidos finalizada');
      }
    };

    fetchPedidos();
  }, []);

  return {pedidos, loading, error};
};
