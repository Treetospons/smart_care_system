import * as z from 'zod';

export const searchSchema = z.object({
  smartCareId: z.string().optional(),
});

export type TSearch = z.infer<typeof searchSchema>;
