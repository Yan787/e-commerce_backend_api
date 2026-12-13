import type { RequestHandler } from 'express';
import type { CategoryParams, CreateCategoryInput, UpdateCategoryInput } from './categories.schema.js';
import * as categoriesService from './categories.service.js';

type CategoryIdHandler<Body = unknown> = RequestHandler<CategoryParams, unknown, Body>;
type CreateCategoryHandler = RequestHandler<Record<string, never>, unknown, CreateCategoryInput>;

export const listCategories: RequestHandler = (_request, response) => {
  response.status(200).json(categoriesService.listCategories());
};

export const getCategory: CategoryIdHandler = (request, response) => {
  response.status(200).json(categoriesService.getCategory(request.params.id));
};

export const createCategory: CreateCategoryHandler = (request, response) => {
  const category = categoriesService.createCategory(request.body);
  response.status(201).json(category);
};

export const updateCategory: CategoryIdHandler<UpdateCategoryInput> = (request, response) => {
  const category = categoriesService.updateCategory(request.params.id, request.body);
  response.status(200).json(category);
};

export const deleteCategory: CategoryIdHandler = (request, response) => {
  categoriesService.deleteCategory(request.params.id);
  response.status(204).end();
};
