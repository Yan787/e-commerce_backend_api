import type { RequestHandler, Response } from 'express';
import type { ZodError } from 'zod';
import { createProductSchema, productIdSchema, updateProductSchema } from './products.schema.js';
import * as productsService from './products.service.js';

type ProductIdHandler = RequestHandler<{ id: string }, unknown, unknown>;

function sendValidationError(response: Response, error: ZodError, prefix: string[] = []) {
  response.status(400).json({
    error: {
      code: 'VALIDATION_ERROR',
      issues: error.issues.map(({ path, message }) => ({ path: [...prefix, ...path], message })),
    },
  });
}

function sendNotFound(response: Response) {
  response.status(404).json({ error: { code: 'NOT_FOUND' } });
}

export const listProducts: RequestHandler = (_request, response) => {
  response.status(200).json(productsService.listProducts());
};

export const createProduct: RequestHandler<Record<string, never>, unknown, unknown> = (
  request,
  response,
) => {
  const result = createProductSchema.safeParse(request.body);

  if (!result.success) {
    sendValidationError(response, result.error);
    return;
  }

  const product = productsService.createProduct(result.data);
  response.status(201).json(product);
};

export const getProduct: ProductIdHandler = (request, response) => {
  const id = productIdSchema.safeParse(request.params.id);
  if (!id.success) return sendValidationError(response, id.error, ['id']);

  const product = productsService.getProduct(id.data);
  if (!product) return sendNotFound(response);

  response.status(200).json(product);
};

export const updateProduct: ProductIdHandler = (request, response) => {
  const id = productIdSchema.safeParse(request.params.id);
  if (!id.success) return sendValidationError(response, id.error, ['id']);

  const input = updateProductSchema.safeParse(request.body);
  if (!input.success) return sendValidationError(response, input.error);

  const product = productsService.updateProduct(id.data, input.data);
  if (!product) return sendNotFound(response);

  response.status(200).json(product);
};

export const deleteProduct: ProductIdHandler = (request, response) => {
  const id = productIdSchema.safeParse(request.params.id);
  if (!id.success) return sendValidationError(response, id.error, ['id']);

  if (!productsService.deleteProduct(id.data)) return sendNotFound(response);

  response.status(204).end();
};
