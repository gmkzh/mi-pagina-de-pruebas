import { LeadStatus } from '@prisma/client';
import { z } from 'zod';

export const LeadQuerySchema = z.object({
  search: z.string().optional(),
  status: z.nativeEnum(LeadStatus).optional(),
  stageId: z.string().optional(),
});

export const LeadCreateSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  status: z.nativeEnum(LeadStatus).default(LeadStatus.NEW),
  stageId: z.string().optional(),
  source: z.string().optional(),
  tags: z.array(z.string()).default([]),
  customFields: z.record(z.unknown()).optional(),
});

export const LeadUpdateSchema = LeadCreateSchema.partial();

export const LeadAssignSchema = z.object({
  ownerId: z.string().uuid(),
});
