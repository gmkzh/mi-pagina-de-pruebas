import { Prisma } from '@prisma/client';

import { prisma } from '../config/prisma';

interface FlowPayload {
  name?: string;
  description?: string;
  definition?: Record<string, unknown>;
  active?: boolean;
}

export class FlowService {
  public async list(user: Express.UserPayload) {
    if (!user.tenantId) {
      throw new Error('Usuario sin tenant asignado');
    }

    return prisma.flow.findMany({
      where: { tenantId: user.tenantId },
      orderBy: { updatedAt: 'desc' },
      select: {
        id: true,
        name: true,
        description: true,
        active: true,
        updatedAt: true,
        definition: true,
      },
    });
  }

  public async getById(user: Express.UserPayload, id: string) {
    if (!user.tenantId) {
      throw new Error('Usuario sin tenant asignado');
    }

    return prisma.flow.findFirstOrThrow({
      where: { id, tenantId: user.tenantId },
      include: { runs: { take: 10, orderBy: { startedAt: 'desc' } } },
    });
  }

  public async create(user: Express.UserPayload, payload: FlowPayload) {
    if (!user.tenantId) {
      throw new Error('Usuario sin tenant asignado');
    }

    return prisma.flow.create({
      data: {
        name: payload.name ?? 'Nuevo flujo',
        description: payload.description,
        definition: payload.definition ?? {},
        active: payload.active ?? false,
        tenantId: user.tenantId,
        createdById: user.id,
      },
    });
  }

  public async update(user: Express.UserPayload, id: string, payload: FlowPayload) {
    await this.getById(user, id);

    const data: Prisma.FlowUpdateInput = {};

    if (payload.name !== undefined) data.name = payload.name;
    if (payload.description !== undefined) data.description = payload.description;
    if (payload.definition !== undefined) data.definition = payload.definition;
    if (payload.active !== undefined) data.active = payload.active;

    return prisma.flow.update({
      where: { id },
      data,
    });
  }
}
