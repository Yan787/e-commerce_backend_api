import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { ConflictError } from '../errors/conflict.error.js';
import { NotFoundError } from '../errors/not-found.error.js';

export const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ConflictError) {
    response.status(409).json({ error: { code: error.code } });
    return;
  }

  if (error instanceof NotFoundError) {
    response.status(404).json({ error: { code: error.code } });
    return;
  }

  if (error instanceof ZodError) {
    const issues = error.issues.map(({ path, message }) => ({ path, message }));
    response.status(400).json({ error: { code: 'VALIDATION_ERROR', issues } });
    return;
  }

  if (error instanceof Error && 'type' in error) {
    switch (error.type) {
      case 'entity.too.large':
        response.status(413).json({ error: { code: 'PAYLOAD_TOO_LARGE' } });
        return;
      case 'entity.parse.failed':
        response.status(400).json({ error: { code: 'INVALID_JSON' } });
        return;
      case 'charset.unsupported':
      case 'encoding.unsupported':
        response.status(415).json({ error: { code: 'UNSUPPORTED_MEDIA_TYPE' } });
        return;
    }
  }

  if (error instanceof URIError && 'status' in error && error.status === 400) {
    response.status(400).json({ error: { code: 'INVALID_URL' } });
    return;
  }

  console.error('Unhandled request error', error);
  response.status(500).json({ error: { code: 'INTERNAL_SERVER_ERROR' } });
};
