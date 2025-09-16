import z from 'zod';
import {TipoUsuario} from "../Domain/TipoUsuario.js";

export const UsuarioSchema = z.object({
  nombre: z.string().min(1, 'El nombre es obligatorio'),
  email: z.email('El email no es válido'),
  telefono: z.string().min(1, 'El teléfono es obligatorio'),
  tipo: z.enum(TipoUsuario)
});