import z from 'zod';
import {UsuarioSchema} from './UsuarioSchema.js';

export const NotificacionSchema = z.object({
  //id: z.string().uuid(),
  usuarioDestino: UsuarioSchema,
  mensaje: z.string().min(2).max(1000),
  fechaAlta: z.date(),
  leida: z.boolean(),
  fechaLeida: z.date().nullable()
});