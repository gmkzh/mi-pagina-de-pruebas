import { z } from 'zod';

export const FlowCreateSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  definition: z.record(z.unknown()),
  active: z.boolean().optional(),
});

export const FlowUpdateSchema = FlowCreateSchema.partial();

export const FlowToggleSchema = z.object({
  active: z.boolean(),
});
