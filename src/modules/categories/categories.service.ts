import type { Page } from '../../shared/list.js';
import { CategoryNameConflictError, CategoryNotFoundError } from './categories.errors.js';
import type { CategoryQuery, Category, CreateCategoryInput, UpdateCategoryInput } from './categories.schema.js';

export interface CategoriesRepository {
  findAll(query: CategoryQuery): Page<Category>;
  findById(id: string): Category | undefined;
  isNameTaken(name: string, excludeId?: string): boolean;
  create(input: CreateCategoryInput): Category;
  updateById(id: string, input: UpdateCategoryInput): Category | undefined;
  deleteById(id: string): boolean;
}

export function createCategoriesService(repository: CategoriesRepository) {
  function ensureUniqueName(name: string, excludeId?: string) {
    if (repository.isNameTaken(name, excludeId)) throw new CategoryNameConflictError();
  }

  function listCategories(query: CategoryQuery) {
    return repository.findAll(query);
  }

  function getCategory(id: string) {
    const category = repository.findById(id);
    if (!category) throw new CategoryNotFoundError();
    return category;
  }

  function createCategory(input: CreateCategoryInput) {
    ensureUniqueName(input.name);
    return repository.create(input);
  }

  function updateCategory(id: string, input: UpdateCategoryInput) {
    if (input.name !== undefined) {
      getCategory(id);
      ensureUniqueName(input.name, id);
    }

    const category = repository.updateById(id, input);
    if (!category) throw new CategoryNotFoundError();
    return category;
  }

  function deleteCategory(id: string) {
    if (!repository.deleteById(id)) throw new CategoryNotFoundError();
  }

  return { listCategories, getCategory, createCategory, updateCategory, deleteCategory };
}

export type CategoriesService = ReturnType<typeof createCategoriesService>;
