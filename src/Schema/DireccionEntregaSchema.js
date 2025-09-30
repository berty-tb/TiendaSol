import z from 'zod';

export const DireccionEntregaSchema = z.object({
  calle: z.string().min(1, 'La calle es obligatoria'),
  altura: z.string().min(1, 'La altura es obligatoria'),
  piso: z.string().optional(),
  departamento: z.string().optional(),
  codigoPostal: z.string().min(1, 'El código postal es obligatorio'),
  ciudad: z.string().min(1, 'La ciudad es obligatoria'),
  provincia: z.string().min(1, 'La provincia es obligatoria'),
  lat: z.number(),
  lon: z.number()
});
