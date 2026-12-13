import { Router } from 'express';
import { validateBody, validateParams } from '../../shared/middlewares/validate.middleware.js';
import {
  createCategory,
  deleteCategory,
  getCategory,
  listCategories,
  updateCategory,
} from './categories.controller.js';
import { categoryParamsSchema, createCategorySchema, updateCategorySchema } from './categories.schema.js';

export const categoriesRouter = Router();
const validateCategoryId = validateParams(categoryParamsSchema);

categoriesRouter.get('/', listCategories);
categoriesRouter.get('/:id', validateCategoryId, getCategory);
categoriesRouter.post('/', validateBody(createCategorySchema), createCategory);
categoriesRouter.patch('/:id', validateCategoryId, validateBody(updateCategorySchema), updateCategory);
categoriesRouter.delete('/:id', validateCategoryId, deleteCategory);
