import z from 'zod';

export const ItemPedidoSchema = z.object({
  producto: z.string().min(1, 'El campo producto'),
  cantidad: z.number().min(1, 'La cantidad debe ser al menos 1'),
})