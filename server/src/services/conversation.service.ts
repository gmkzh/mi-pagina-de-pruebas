import createHttpError from 'http-errors';

import { MessageDirection } from '@prisma/client';

import { prisma } from '../config/prisma';
import { WhatsAppService } from './whatsapp.service';

interface MessageInput {
  type: string;
  body: string;
}

export class ConversationService {
  private whatsappService = new WhatsAppService();

  public async list(user: Express.UserPayload) {
    const conversations = await prisma.conversation.findMany({
      where: { tenantId: user.tenantId },
      include: {
        lead: { select: { id: true, fullName: true } },
        assignedTo: { select: { id: true, fullName: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });

    return conversations;
  }

  public async getById(user: Express.UserPayload, id: string) {
    const conversation = await prisma.conversation.findFirst({
      where: { id, tenantId: user.tenantId },
      include: {
        lead: true,
        messages: { orderBy: { sentAt: 'asc' } },
        assignedTo: true,
      },
    });

    if (!conversation) {
      throw createHttpError(404, 'Conversación no encontrada');
    }

    return conversation;
  }

  public async sendMessage(user: Express.UserPayload, conversationId: string, input: MessageInput) {
    const conversation = await this.getById(user, conversationId);

    const message = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        userId: user.id,
        direction: MessageDirection.OUTBOUND,
        type: input.type,
        body: input.body,
      },
    });

    if (conversation.lead?.phone) {
      await this.whatsappService.sendTextMessage(conversation.lead.phone, input.body);
    }

    return message;
  }

  public async addInternalNote(user: Express.UserPayload, conversationId: string, body: string) {
    await this.getById(user, conversationId);

    const note = await prisma.message.create({
      data: {
        conversationId,
        userId: user.id,
        direction: MessageDirection.INTERNAL,
        type: 'NOTE',
        body,
      },
    });

    return note;
  }

  public async assign(user: Express.UserPayload, conversationId: string, assigneeId: string) {
    await this.getById(user, conversationId);

    const conversation = await prisma.conversation.update({
      where: { id: conversationId },
      data: { assignedToId: assigneeId },
      include: { assignedTo: true },
    });

    return conversation;
  }

  public async receiveMessage(payload: { conversationId: string; body: string; waMessageId: string }) {
    const conversation = await prisma.conversation.findUnique({ where: { id: payload.conversationId } });

    if (!conversation) {
      throw createHttpError(404, 'Conversación no encontrada');
    }

    const message = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        direction: MessageDirection.INBOUND,
        body: payload.body,
        waMessageId: payload.waMessageId,
      },
    });

    await prisma.conversation.update({
      where: { id: conversation.id },
      data: { updatedAt: new Date() },
    });

    return message;
  }

  public async getByWaId(waConversationId: string) {
    return prisma.conversation.findUnique({ where: { waConversationId } });
  }

  public async findLeadByPhone(phone: string) {
    return prisma.lead.findFirst({ where: { phone } });
  }

  public async createConversationForLead(leadId: string, waConversationId: string) {
    const lead = await prisma.lead.findUniqueOrThrow({ where: { id: leadId } });

    return prisma.conversation.create({
      data: {
        leadId,
        tenantId: lead.tenantId,
        waConversationId,
      },
    });
  }
}
