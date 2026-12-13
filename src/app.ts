import express from 'express';
import * as categoriesRepository from './modules/categories/categories.repository.js';
import { createCategoriesRouter } from './modules/categories/categories.routes.js';
import { createCategoriesService } from './modules/categories/categories.service.js';
import * as productsRepository from './modules/products/products.repository.js';
import { createProductsRouter } from './modules/products/products.routes.js';
import { createProductsService } from './modules/products/products.service.js';
import { errorHandler } from './shared/middlewares/error-handler.middleware.js';
import { notFound } from './shared/middlewares/not-found.middleware.js';

const app = express();
const categoriesService = createCategoriesService(categoriesRepository);
const productsService = createProductsService(productsRepository);

app.use(express.json({ limit: '16kb' }));
app.use('/api/products', createProductsRouter(productsService));
app.use('/api/categories', createCategoriesRouter(categoriesService));

app.use(notFound);
app.use(errorHandler);

export default app;
