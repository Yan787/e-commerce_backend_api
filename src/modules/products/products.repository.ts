import { selectPage, type Page } from '../../shared/list.js';
import { randomUUID } from 'node:crypto';
import type { ProductQuery, CreateProductInput, Product, UpdateProductInput } from './products.schema.js';

const products = new Map<string, Product>();

export function findAll(query: ProductQuery): Page<Product> {
  const items = [...products.values()].filter((product) => {
    if (query.minPrice !== undefined && product.price < query.minPrice) return false;
    if (query.maxPrice !== undefined && product.price > query.maxPrice) return false;
    return query.inStock === undefined || (product.quantity > 0) === query.inStock;
  });
  return selectPage(items, query, (item) => item[query.sortBy]);
}

export function findById(id: string): Product | undefined {
  return structuredClone(products.get(id));
}

export function updateById(id: string, input: UpdateProductInput): Product | undefined {
  const current = products.get(id);
  if (!current) return undefined;

  const updated: Product = {
    ...current,
    name: input.name ?? current.name,
    description: input.description ?? current.description,
    price: input.price ?? current.price,
    quantity: input.quantity ?? current.quantity,
    updatedAt: new Date(),
  };
  products.set(id, updated);
  return structuredClone(updated);
}

export function deleteById(id: string): boolean {
  return products.delete(id);
}

export function create(input: CreateProductInput): Product {
  const now = new Date();
  const product: Product = {
    ...input,
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  };

  products.set(product.id, product);
  return structuredClone(product);
}

create({
  name: 'Mechanical Keyboard',
  description: 'Compact keyboard with tactile switches.',
  price: 7999,
  quantity: 12,
});

create({
  name: 'Wireless Mouse',
  description: 'Rechargeable mouse with a USB receiver.',
  price: 3499,
  quantity: 25,
});
