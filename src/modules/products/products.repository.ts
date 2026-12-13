import { randomUUID } from 'node:crypto';
import type { CreateProductInput, Product, UpdateProductInput } from './products.schema.js';

const products: Product[] = [];

export function findAll(): Product[] {
  return structuredClone(products);
}

export function findById(id: string): Product | undefined {
  return structuredClone(products.find((product) => product.id === id));
}

export function updateById(id: string, input: UpdateProductInput): Product | undefined {
  const index = products.findIndex((product) => product.id === id);
  const current = products[index];
  if (!current) return undefined;

  const updated: Product = {
    ...current,
    name: input.name ?? current.name,
    description: input.description ?? current.description,
    price: input.price ?? current.price,
    quantity: input.quantity ?? current.quantity,
    updatedAt: new Date(),
  };
  products[index] = updated;
  return structuredClone(updated);
}

export function deleteById(id: string): boolean {
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) return false;

  products.splice(index, 1);
  return true;
}

export function create(input: CreateProductInput): Product {
  const now = new Date();
  const product: Product = {
    ...input,
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
  };

  products.push(product);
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
