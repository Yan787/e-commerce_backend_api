import { Router } from 'express';
import { validateBody, validateParams } from '../../shared/middlewares/validate.middleware.js';
import { createProductSchema, productParamsSchema, updateProductSchema } from './products.schema.js';
import { createProductsController } from './products.controller.js';
import type { ProductsService } from './products.service.js';

export function createProductsRouter(service: ProductsService) {
  const router = Router();
  const controller = createProductsController(service);
  const validateProductId = validateParams(productParamsSchema);

  router.get('/', controller.listProducts);
  router.get('/:id', validateProductId, controller.getProduct);
  router.post('/', validateBody(createProductSchema), controller.createProduct);
  router.patch('/:id', validateProductId, validateBody(updateProductSchema), controller.updateProduct);
  router.delete('/:id', validateProductId, controller.deleteProduct);

  return router;
}
