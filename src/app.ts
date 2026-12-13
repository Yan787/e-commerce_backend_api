import express from 'express';
import { categoriesRouter } from './modules/categories/categories.routes.js';
import { productsRouter } from './modules/products/products.routes.js';

const app = express();

app.use(express.json());
app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);

export default app;
