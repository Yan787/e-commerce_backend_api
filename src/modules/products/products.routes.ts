import { Router } from 'express';
import { validateBody, validateParams } from '../../shared/middlewares/validate.middleware.js';
import { createProductSchema, productParamsSchema, updateProductSchema } from './products.schema.js';
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from './products.controller.js';

export const productsRouter = Router();
const validateProductId = validateParams(productParamsSchema);

productsRouter.get('/', listProducts);
productsRouter.get('/:id', validateProductId, getProduct);
productsRouter.post('/', validateBody(createProductSchema), createProduct);
productsRouter.patch('/:id', validateProductId, validateBody(updateProductSchema), updateProduct);
productsRouter.delete('/:id', validateProductId, deleteProduct);
