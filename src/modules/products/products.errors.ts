import { NotFoundError } from '../../shared/errors/not-found.error.js';

export class ProductNotFoundError extends NotFoundError {
  constructor() {
    super('PRODUCT_NOT_FOUND');
  }
}
