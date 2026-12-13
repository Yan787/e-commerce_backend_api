import { z } from 'zod';

const portSchema = z.string().regex(/^\d+$/).transform(Number).pipe(z.int().min(1).max(65535));

export function readPort(): number {
  const result = portSchema.safeParse(process.env.PORT ?? '3000');
  if (!result.success) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }
  return result.data;
}

export function readCorsOrigins(): string[] {
  const origins = process.env.CORS_ORIGINS ?? 'http://localhost:5173,http://localhost:3000';
  return origins.split(',').map((value) => {
    const url = new URL(value.trim());
    if (!['http:', 'https:'].includes(url.protocol) || url.origin !== value.trim().replace(/\/$/, '')) {
      throw new Error('CORS_ORIGINS must contain comma-separated HTTP or HTTPS origins');
    }
    return url.origin;
  });
}
