import * as productsRepository from './products.repository.js';
import type { CreateProductInput, UpdateProductInput } from './products.schema.js';

export function listProducts() {
  return productsRepository.findAll();
}

export function createProduct(input: CreateProductInput) {
  return productsRepository.create(input);
}

export function getProduct(id: string) {
  return productsRepository.findById(id);
}

export function updateProduct(id: string, input: UpdateProductInput) {
  return productsRepository.updateById(id, input);
}

export function deleteProduct(id: string) {
  return productsRepository.deleteById(id);
}
