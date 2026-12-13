import { CategoryNotFoundError } from './categories.errors.js';
import * as categoriesRepository from './categories.repository.js';
import type { CreateCategoryInput, UpdateCategoryInput } from './categories.schema.js';

export function listCategories() {
  return categoriesRepository.findAll();
}

export function getCategory(id: string) {
  const category = categoriesRepository.findById(id);
  if (!category) throw new CategoryNotFoundError();
  return category;
}

export function createCategory(input: CreateCategoryInput) {
  return categoriesRepository.create(input);
}

export function updateCategory(id: string, input: UpdateCategoryInput) {
  const category = categoriesRepository.updateById(id, input);
  if (!category) throw new CategoryNotFoundError();
  return category;
}

export function deleteCategory(id: string) {
  if (!categoriesRepository.deleteById(id)) throw new CategoryNotFoundError();
}
