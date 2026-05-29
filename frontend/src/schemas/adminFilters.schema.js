import { z } from 'zod';

export const questionFiltersSchema = z.object({
  category: z.string().min(1, 'Category filter is required'),
  status: z.enum(['all', 'active', 'inactive']),
});

export const questionFiltersDefaultValues = {
  category: 'all',
  status: 'all',
};
