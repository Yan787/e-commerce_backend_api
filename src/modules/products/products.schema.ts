import { z } from 'zod';

export const createProductSchema = z.strictObject({
  name: z.string().trim().min(1),
  description: z.string().trim().min(1),
  price: z.int().nonnegative(),
  quantity: z.int().nonnegative(),
});

export const productIdSchema = z.uuid();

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
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type Product = z.infer<typeof productSchema>;
