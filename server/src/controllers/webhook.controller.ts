import { Request, Response } from 'express';

import { env } from '../config/env';
import { logger } from '../config/logger';
import { ConversationService } from '../services/conversation.service';

export class WebhookController {
  private conversationService = new ConversationService();

  public verifyWhatsApp = (req: Request, res: Response) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode === 'subscribe' && token === env.WHATSAPP_VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    }

    return res.status(403).send();
  };

  public handleWhatsApp = async (req: Request, res: Response) => {
    const entries = req.body.entry ?? [];

    for (const entry of entries) {
      const changes = entry.changes ?? [];

      for (const change of changes) {
        if (change.value?.messages) {
          for (const message of change.value.messages) {
            logger.info({ message }, 'Mensaje entrante');

            if (message.from && message.id) {
              // TODO: mapear conversationId por waConversationId
              const conversation = await this.findOrCreateConversation(change.value, message.from);

              await this.conversationService.receiveMessage({
                conversationId: conversation.id,
                body: message.text?.body ?? '',
                waMessageId: message.id,
              });
            }
          }
        }
      }
    }

    res.sendStatus(200);
  };

  private async findOrCreateConversation(value: any, from: string) {
    const waConversationId = value?.conversation?.id ?? value?.metadata?.phone_number_id ?? from;

    const existing = await this.conversationService.getByWaId(waConversationId);

    if (existing) {
      return existing;
    }

    // fallback sencillo: asociar por teléfono si existe un lead
    const lead = await this.conversationService.findLeadByPhone(from);

    if (lead) {
      return this.conversationService.createConversationForLead(lead.id, waConversationId);
    }

    // TODO: crear lead automático si no existe.
    throw new Error('No se pudo asociar la conversación entrante');
  }
}
