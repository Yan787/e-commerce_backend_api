import { Router } from 'express';
import { validateBody, validateParams } from '../../shared/middlewares/validate.middleware.js';
import { createCategoriesController } from './categories.controller.js';
import { categoryParamsSchema, createCategorySchema, updateCategorySchema } from './categories.schema.js';
import type { CategoriesService } from './categories.service.js';

export function createCategoriesRouter(service: CategoriesService) {
  const router = Router();
  const controller = createCategoriesController(service);
  const validateCategoryId = validateParams(categoryParamsSchema);

  router.get('/', controller.listCategories);
  router.get('/:id', validateCategoryId, controller.getCategory);
  router.post('/', validateBody(createCategorySchema), controller.createCategory);
  router.patch('/:id', validateCategoryId, validateBody(updateCategorySchema), controller.updateCategory);
  router.delete('/:id', validateCategoryId, controller.deleteCategory);

  return router;
}
