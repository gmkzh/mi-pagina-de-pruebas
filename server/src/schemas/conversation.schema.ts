import { z } from 'zod';

export const ConversationMessageSchema = z.object({
  type: z.string().default('TEXT'),
  body: z.string().min(1),
});

export const ConversationInternalNoteSchema = z.object({
  body: z.string().min(1),
});

export const ConversationAssignSchema = z.object({
  assigneeId: z.string().uuid(),
});

export const WebhookVerificationSchema = z.object({
  'hub.mode': z.string(),
  'hub.challenge': z.string(),
  'hub.verify_token': z.string(),
});

export const WebhookMessageSchema = z.object({
  object: z.string(),
  entry: z.array(z.unknown()),
});
