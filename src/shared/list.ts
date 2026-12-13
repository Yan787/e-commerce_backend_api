import type { Response } from 'express';
import { z } from 'zod';

export const integerQuery = z.string().regex(/^\d+$/).transform(Number).pipe(z.int().nonnegative());

export const listQuerySchema = z.strictObject({
  page: integerQuery.pipe(z.number().min(1).max(1_000_000)).default(1),
  limit: integerQuery.pipe(z.number().min(1).max(100)).default(20),
  search: z.string().trim().min(1).max(100).optional(),
  name: z.string().trim().min(1).max(150).optional(),
  sortBy: z.enum(['name', 'createdAt', 'updatedAt']).default('createdAt'),
  order: z.enum(['asc', 'desc']).default('asc'),
});

type ListQuery = Omit<z.infer<typeof listQuerySchema>, 'sortBy'> & { sortBy: string };

export interface Page<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
}

function normalize(text: string) {
  return text.normalize('NFC').toLowerCase();
}

const collator = new Intl.Collator('ru', { sensitivity: 'accent', numeric: true });

export function selectPage<T extends { name: string; description?: string | undefined }>(
  items: T[],
  query: ListQuery,
  sortValue: (item: T) => string | number | Date,
): Page<T> {
  const { page, limit, order } = query;
  const search = query.search && normalize(query.search);
  const name = query.name && normalize(query.name);
  const matches = items.filter((item) => {
    if (name && normalize(item.name) !== name) return false;
    return !search || normalize(item.name).includes(search) ||
      normalize(item.description ?? '').includes(search);
  });

  matches.sort((left, right) => {
    const a = sortValue(left);
    const b = sortValue(right);
    const comparison = typeof a === 'string' && typeof b === 'string'
      ? collator.compare(a, b)
      : Number(a) - Number(b);
    return order === 'asc' ? comparison : -comparison;
  });

  const offset = (page - 1) * limit;
  return { items: structuredClone(matches.slice(offset, offset + limit)), page, limit, total: matches.length };
}

export const paginationHeaders = ['X-Page', 'X-Limit', 'X-Total-Count', 'X-Total-Pages'];

export function sendPage<T>(response: Response, result: Page<T>) {
  response.set({
    'X-Page': String(result.page),
    'X-Limit': String(result.limit),
    'X-Total-Count': String(result.total),
    'X-Total-Pages': String(Math.ceil(result.total / result.limit)),
  });
  response.status(200).json(result.items);
}
