import { sendPage } from '../../shared/list.js';
import type { RequestHandler } from 'express';
import type { ProductQuery, CreateProductInput, ProductParams, UpdateProductInput } from './products.schema.js';
import type { ProductsService } from './products.service.js';

type ProductIdHandler<Body = unknown> = RequestHandler<ProductParams, unknown, Body>;
type CreateProductHandler = RequestHandler<Record<string, never>, unknown, CreateProductInput>;

export function createProductsController(productsService: ProductsService) {
  const listProducts: RequestHandler = (_request, response) => {
    const query: ProductQuery = response.locals.query;
    sendPage(response, productsService.listProducts(query));
  };

  const getProduct: ProductIdHandler = (request, response) => {
    const product = productsService.getProduct(request.params.id);
    response.status(200).json(product);
  };

  const createProduct: CreateProductHandler = (request, response) => {
    const product = productsService.createProduct(request.body);
    response.status(201).json(product);
  };

  const updateProduct: ProductIdHandler<UpdateProductInput> = (request, response) => {
    const product = productsService.updateProduct(request.params.id, request.body);
    response.status(200).json(product);
  };

  const deleteProduct: ProductIdHandler = (request, response) => {
    productsService.deleteProduct(request.params.id);
    response.status(204).end();
  };

  return { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
}
