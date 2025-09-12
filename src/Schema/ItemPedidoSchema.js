import z from 'zod';
import { ProductoSchema } from './ProductoSchema.js';

export const ItemPedidoSchema = z.object({
  producto: ProductoSchema,
  cantidad: z.number().min(1, 'La cantidad debe ser al menos 1'),
  precioUnitario: z.number().min(0, 'El precio unitario no puede ser negativo')
})