import { prisma } from '../config/prisma';

export class AnalyticsService {
  public async getOverview(user: Express.UserPayload) {
    const [leadsCount, wonCount, lostCount, conversationsCount] = await Promise.all([
      prisma.lead.count({ where: { tenantId: user.tenantId } }),
      prisma.lead.count({ where: { tenantId: user.tenantId, status: 'WON' } }),
      prisma.lead.count({ where: { tenantId: user.tenantId, status: 'LOST' } }),
      prisma.conversation.count({ where: { tenantId: user.tenantId } }),
    ]);

    return {
      leadsCount,
      wonCount,
      lostCount,
      conversationsCount,
      conversionRate: leadsCount > 0 ? wonCount / leadsCount : 0,
    };
  }

  public async getByOperator(user: Express.UserPayload) {
    const stats = await prisma.user.findMany({
      where: { tenantId: user.tenantId },
      select: {
        id: true,
        fullName: true,
        conversations: { select: { id: true } },
        messages: { where: { direction: 'OUTBOUND' }, select: { id: true } },
      },
    });

    return stats.map((operator) => ({
      id: operator.id,
      name: operator.fullName,
      conversations: operator.conversations.length,
      outboundMessages: operator.messages.length,
    }));
  }

  public async getFunnels(user: Express.UserPayload) {
    const stages = await prisma.leadStage.findMany({
      where: { tenantId: user.tenantId },
      include: { _count: { select: { leads: true } } },
      orderBy: { order: 'asc' },
    });

    return stages.map((stage) => ({
      id: stage.id,
      name: stage.name,
      count: stage._count.leads,
    }));
  }
}
