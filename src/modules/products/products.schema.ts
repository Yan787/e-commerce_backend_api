import { z } from 'zod';

export const createProductSchema = z.strictObject({
  name: z.string().trim().min(1).max(150),
  description: z.string().trim().min(1).max(3000),
  price: z.int().nonnegative().max(100_000_000),
  quantity: z.int().nonnegative().max(1_000_000),
});

export const productIdSchema = z.uuid();
export const productParamsSchema = z.object({ id: productIdSchema });

export const updateProductSchema = createProductSchema.partial().refine(
  (input) => Object.values(input).some((value) => value !== undefined),
  { message: 'Provide at least one product field' },
);

export const productSchema = createProductSchema.extend({
  id: productIdSchema,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type ProductParams = z.infer<typeof productParamsSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type Product = z.infer<typeof productSchema>;
