import { z } from 'zod';
import { listQuerySchema } from '../../shared/list.js';

export const categoryQuerySchema = listQuerySchema;
export type CategoryQuery = z.infer<typeof categoryQuerySchema>;

export const categoryParamsSchema = z.object({ id: z.uuid() });

export const createCategorySchema = z.strictObject({
  name: z.string().trim().min(1).max(150),
  description: z.string().trim().max(3000).optional(),
});

export const updateCategorySchema = createCategorySchema.partial().refine(
  (input) => input.name !== undefined || input.description !== undefined,
  { message: 'Provide at least one category field' },
);

export const categorySchema = createCategorySchema.extend({
  id: categoryParamsSchema.shape.id,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CategoryParams = z.infer<typeof categoryParamsSchema>;
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type Category = z.infer<typeof categorySchema>;
