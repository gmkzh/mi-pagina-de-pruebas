import createHttpError from 'http-errors';

import { LeadStatus, Prisma } from '@prisma/client';

import { prisma } from '../config/prisma';

interface ListInput {
  search?: string;
  status?: LeadStatus;
  stageId?: string;
}

interface LeadCreatePayload {
  fullName: string;
  email?: string;
  phone?: string;
  status?: LeadStatus;
  stageId?: string;
  source?: string;
  tags?: string[];
  customFields?: Record<string, unknown>;
}

type LeadUpdatePayload = Partial<LeadCreatePayload>;

export class LeadService {
  public async list(user: Express.UserPayload, query: ListInput) {
    const filters: Prisma.LeadWhereInput = {
      tenantId: user.tenantId,
    };

    if (query.status) {
      filters.status = query.status;
    }

    if (query.stageId) {
      filters.leadStageId = query.stageId;
    }

    if (query.search) {
      filters.OR = [
        { fullName: { contains: query.search, mode: 'insensitive' } },
        { email: { contains: query.search, mode: 'insensitive' } },
        { phone: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const leads = await prisma.lead.findMany({
      where: filters,
      include: {
        stage: true,
        owner: { select: { id: true, fullName: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return { leads, meta: { total: leads.length } };
  }

  public async create(user: Express.UserPayload, data: LeadCreatePayload) {
    if (!user.tenantId) {
      throw createHttpError(400, 'Usuario sin tenant asignado');
    }

    const lead = await prisma.lead.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        status: data.status ?? LeadStatus.NEW,
        source: data.source,
        tags: data.tags ?? [],
        customFields: data.customFields,
        tenantId: user.tenantId,
        ownerId: user.id,
        leadStageId: data.stageId,
      },
      include: { stage: true, owner: true },
    });

    return lead;
  }

  public async getById(user: Express.UserPayload, id: string) {
    const lead = await prisma.lead.findFirst({
      where: { id, tenantId: user.tenantId },
      include: {
        stage: true,
        owner: true,
        conversations: {
          include: {
            messages: {
              orderBy: { sentAt: 'asc' },
              take: 50,
            },
          },
        },
        activities: {
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
      },
    });

    if (!lead) {
      throw createHttpError(404, 'Lead no encontrado');
    }

    return lead;
  }

  public async update(user: Express.UserPayload, id: string, data: LeadUpdatePayload) {
    const lead = await this.getById(user, id);

    const payload: Prisma.LeadUpdateInput = {};

    if (data.fullName !== undefined) payload.fullName = data.fullName;
    if (data.email !== undefined) payload.email = data.email;
    if (data.phone !== undefined) payload.phone = data.phone;
    if (data.status !== undefined) payload.status = data.status;
    if (data.source !== undefined) payload.source = data.source;
    if (data.tags !== undefined) payload.tags = data.tags;
    if (data.customFields !== undefined) payload.customFields = data.customFields;
    if (data.stageId !== undefined) payload.leadStageId = data.stageId;

    const updated = await prisma.lead.update({
      where: { id: lead.id },
      data: payload,
      include: { stage: true, owner: true },
    });

    return updated;
  }

  public async assign(user: Express.UserPayload, id: string, ownerId: string) {
    await this.getById(user, id);

    const updated = await prisma.lead.update({
      where: { id },
      data: { ownerId },
      include: { owner: true },
    });

    return updated;
  }
}
