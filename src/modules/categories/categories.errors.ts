import { ConflictError } from '../../shared/errors/conflict.error.js';
import { NotFoundError } from '../../shared/errors/not-found.error.js';

export class CategoryNameConflictError extends ConflictError {
  constructor() {
    super('CATEGORY_NAME_CONFLICT');
  }
}

export class CategoryNotFoundError extends NotFoundError {
  constructor() {
    super('CATEGORY_NOT_FOUND');
  }
}
