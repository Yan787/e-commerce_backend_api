import type { RequestHandler } from 'express';
import type { CreateProductInput, ProductParams, UpdateProductInput } from './products.schema.js';
import * as productsService from './products.service.js';

type ProductIdHandler<Body = unknown> = RequestHandler<ProductParams, unknown, Body>;
type CreateProductHandler = RequestHandler<Record<string, never>, unknown, CreateProductInput>;

export const listProducts: RequestHandler = (_request, response) => {
  response.status(200).json(productsService.listProducts());
};

export const getProduct: ProductIdHandler = (request, response) => {
  const product = productsService.getProduct(request.params.id);

  response.status(200).json(product);
};

export const createProduct: CreateProductHandler = (request, response) => {
  const product = productsService.createProduct(request.body);
  response.status(201).json(product);
};

export const updateProduct: ProductIdHandler<UpdateProductInput> = (request, response) => {
  const product = productsService.updateProduct(request.params.id, request.body);

  response.status(200).json(product);
};

export const deleteProduct: ProductIdHandler = (request, response) => {
  productsService.deleteProduct(request.params.id);

  response.status(204).end();
};
