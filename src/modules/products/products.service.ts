import type { Page } from '../../shared/list.js';
import { ProductNotFoundError } from './products.errors.js';
import type { ProductQuery, CreateProductInput, Product, UpdateProductInput } from './products.schema.js';

export interface ProductsRepository {
  findAll(query: ProductQuery): Page<Product>;
  findById(id: string): Product | undefined;
  create(input: CreateProductInput): Product;
  updateById(id: string, input: UpdateProductInput): Product | undefined;
  deleteById(id: string): boolean;
}

export function createProductsService(repository: ProductsRepository) {
  function listProducts(query: ProductQuery) {
    return repository.findAll(query);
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
