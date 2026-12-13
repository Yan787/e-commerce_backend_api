import express from 'express';
import { categoriesRouter } from './modules/categories/categories.routes.js';
import { productsRouter } from './modules/products/products.routes.js';
import { errorHandler } from './shared/middlewares/error-handler.middleware.js';
import { notFound } from './shared/middlewares/not-found.middleware.js';

const app = express();

app.use(express.json({ limit: '16kb' }));
app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
