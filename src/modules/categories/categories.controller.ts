import { sendPage } from '../../shared/list.js';
import type { RequestHandler } from 'express';
import type { CategoryQuery, CategoryParams, CreateCategoryInput, UpdateCategoryInput } from './categories.schema.js';
import type { CategoriesService } from './categories.service.js';

type CategoryIdHandler<Body = unknown> = RequestHandler<CategoryParams, unknown, Body>;
type CreateCategoryHandler = RequestHandler<Record<string, never>, unknown, CreateCategoryInput>;

export function createCategoriesController(categoriesService: CategoriesService) {
  const listCategories: RequestHandler = (_request, response) => {
    const query: CategoryQuery = response.locals.query;
    sendPage(response, categoriesService.listCategories(query));
  };

  const getCategory: CategoryIdHandler = (request, response) => {
    response.status(200).json(categoriesService.getCategory(request.params.id));
  };

  const createCategory: CreateCategoryHandler = (request, response) => {
    const category = categoriesService.createCategory(request.body);
    response.status(201).json(category);
  };

  const updateCategory: CategoryIdHandler<UpdateCategoryInput> = (request, response) => {
    const category = categoriesService.updateCategory(request.params.id, request.body);
    response.status(200).json(category);
  };

  const deleteCategory: CategoryIdHandler = (request, response) => {
    categoriesService.deleteCategory(request.params.id);
    response.status(204).end();
  };

  return { listCategories, getCategory, createCategory, updateCategory, deleteCategory };
}
