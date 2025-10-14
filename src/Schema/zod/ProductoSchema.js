import z from 'zod';
import {Moneda} from "../../Domain/Moneda.js";
import {CategoriaSchema} from './CategoriaSchema.js';

export const ProductoSchema = z.object({
  vendedor: z.string().min(24, 'El ID del vendedor debe tener 24 caracteres').max(24, 'El ID del vendedor debe tener 24 caracteres'),
  titulo: z.string().min(1, 'El título es obligatorio'),
  descripcion: z.string().min(1, 'La descripción es obligatoria'),
  categorias: z.array(CategoriaSchema).min(1, 'La categoria es obligatoria'),
  precio: z.number().min(0, 'El precio no puede ser negativo'),
  moneda: z.enum(Moneda),
  stock: z.number().min(0, 'El stock no puede ser negativo'),
  fotos: z.array(z.url('La foto debe ser una URL válida')).optional()
});