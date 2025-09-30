import z from 'zod';
import {UsuarioSchema} from './UsuarioSchema.js';
import {DireccionEntregaSchema} from './DireccionEntregaSchema.js';
import {ItemPedidoSchema} from "./ItemPedidoSchema.js";
import {Moneda} from "../Domain/Moneda.js";

export const PedidoSchema = z.object({
  comprador: UsuarioSchema,
  items: z.array(ItemPedidoSchema).min(1, 'El pedido debe tener al menos un item'),
  moneda: z.enum(Object.values(Moneda)),
  direccionEntrega: DireccionEntregaSchema
});