import { selectPage, type Page } from '../../shared/list.js';
import { randomUUID } from 'node:crypto';
import type { CategoryQuery, Category, CreateCategoryInput, UpdateCategoryInput } from './categories.schema.js';

const categories = new Map<string, Category>();

export function findAll(query: CategoryQuery): Page<Category> {
  const items = [...categories.values()];
  return selectPage(items, query, (item) => item[query.sortBy]);
}

export function findById(id: string): Category | undefined {
  return structuredClone(categories.get(id));
}

function nameKey(name: string): string {
  return name.trim().normalize('NFC').toLowerCase();
}

export function isNameTaken(name: string, excludeId?: string): boolean {
  const key = nameKey(name);
  for (const category of categories.values()) {
    if (category.id !== excludeId && nameKey(category.name) === key) return true;
  }
  return false;
}

export function create(input: CreateCategoryInput): Category {
  const now = new Date();
  const category: Category = {
    ...input,
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  };

  categories.set(category.id, category);
  return structuredClone(category);
}

export function updateById(id: string, input: UpdateCategoryInput): Category | undefined {
  const current = categories.get(id);
  if (!current) return undefined;

  const updated: Category = {
    ...current,
    name: input.name ?? current.name,
    description: input.description ?? current.description,
    updatedAt: new Date(),
  };

  categories.set(id, updated);
  return structuredClone(updated);
}

export function deleteById(id: string): boolean {
  return categories.delete(id);
}
