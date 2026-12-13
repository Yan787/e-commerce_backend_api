import { NotFoundError } from '../../shared/errors/not-found.error.js';

export class CategoryNotFoundError extends NotFoundError {
  constructor() {
    super('CATEGORY_NOT_FOUND');
  }
}
