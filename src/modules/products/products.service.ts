import { ProductNotFoundError } from './products.errors.js';
import type { CreateProductInput, Product, UpdateProductInput } from './products.schema.js';

export interface ProductsRepository {
  findAll(): Product[];
  findById(id: string): Product | undefined;
  create(input: CreateProductInput): Product;
  updateById(id: string, input: UpdateProductInput): Product | undefined;
  deleteById(id: string): boolean;
}

export function createProductsService(repository: ProductsRepository) {
  function listProducts() {
    return repository.findAll();
  }

  function getProduct(id: string) {
    const product = repository.findById(id);
    if (!product) throw new ProductNotFoundError();
    return product;
  }

  function createProduct(input: CreateProductInput) {
    return repository.create(input);
  }

  function updateProduct(id: string, input: UpdateProductInput) {
    const product = repository.updateById(id, input);
    if (!product) throw new ProductNotFoundError();
    return product;
  }

  function deleteProduct(id: string) {
    if (!repository.deleteById(id)) throw new ProductNotFoundError();
  }

  return { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
}

export type ProductsService = ReturnType<typeof createProductsService>;
