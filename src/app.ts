import express from 'express';
import * as categoriesRepository from './modules/categories/categories.repository.js';
import { createCategoriesRouter } from './modules/categories/categories.routes.js';
import { createCategoriesService } from './modules/categories/categories.service.js';
import { productsRouter } from './modules/products/products.routes.js';
import { errorHandler } from './shared/middlewares/error-handler.middleware.js';
import { notFound } from './shared/middlewares/not-found.middleware.js';

const app = express();
const categoriesService = createCategoriesService(categoriesRepository);

app.use(express.json({ limit: '16kb' }));
app.use('/api/products', productsRouter);
app.use('/api/categories', createCategoriesRouter(categoriesService));

app.use(notFound);
app.use(errorHandler);

export default app;
