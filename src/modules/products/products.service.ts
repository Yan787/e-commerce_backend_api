import { ProductNotFoundError } from './products.errors.js';
import * as productsRepository from './products.repository.js';
import type { CreateProductInput, UpdateProductInput } from './products.schema.js';

export function listProducts() {
  return productsRepository.findAll();
}

export function createProduct(input: CreateProductInput) {
  return productsRepository.create(input);
}

export function getProduct(id: string) {
  const product = productsRepository.findById(id);
  if (!product) throw new ProductNotFoundError();
  return product;
}

export function updateProduct(id: string, input: UpdateProductInput) {
  const product = productsRepository.updateById(id, input);
  if (!product) throw new ProductNotFoundError();
  return product;
}

export function deleteProduct(id: string) {
  if (!productsRepository.deleteById(id)) throw new ProductNotFoundError();
}
