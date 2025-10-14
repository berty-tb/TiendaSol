import z from 'zod';

export const DireccionEntregaSchema = z.object({
  calle: z.string().min(1, 'La calle es obligatoria'),
  altura: z.string().min(1, 'La altura es obligatoria'),
  piso: z.string().optional(),
  departamento: z.string().optional(),
  codigoPostal: z.string().min(1, 'El código postal es obligatorio'),
  ciudad: z.string().min(1, 'La ciudad es obligatoria'),
  provincia: z.string().min(1, 'La provincia es obligatoria'),
  pais: z.string().min(1, 'El país es obligatorio'),
  lat: z.number(),
  lon: z.number(),
  usuario: z.string().min(24, 'El ID de usuario debe tener 24 caracteres').max(24, 'El ID de usuario debe tener 24 caracteres'),
});