import z from 'zod';
import {ItemPedidoSchema} from "./ItemPedidoSchema.js";
import {Moneda} from "../../Domain/Moneda.js";

export const PedidoSchema = z.object({
  comprador: z.string().min(1, 'El campo comprador es obligatorio'),
  items: z.array(ItemPedidoSchema).min(1, 'El pedido debe tener al menos un item'),
  moneda: z.enum(Object.values(Moneda)),
  direccionEntrega: z.string().min(1, 'El campo direccion es obligatorio'),
});