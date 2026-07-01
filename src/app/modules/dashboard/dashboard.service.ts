import prisma from '../../../config/db';
import redisClient from '../../../config/redis';
import { IDashboardSummary, IWipSummaryItem } from './dashboard.interface';

const WIP_CACHE_KEY = 'dashboard:wip-summary';
const WIP_CACHE_TTL_SECONDS = 30;

// Demand targets would normally live in their own table (Admin-configurable).
// Hardcoded here to keep the RAG-adjacent example self-contained; swap for
// a `DemandTarget` Prisma model when wiring this up for real.
const DEMAND_TARGETS: Record<'CUTTING' | 'SEWING' | 'RIB', number> = {
  CUTTING: 5000,
  SEWING: 4500,
  RIB: 2000,
};

const getWipSummary = async (): Promise<IWipSummaryItem[]> => {
  const cached = await redisClient.get(WIP_CACHE_KEY);
  if (cached) {
    return JSON.parse(cached) as IWipSummaryItem[];
  }

  const grouped = await prisma.input.groupBy({
    by: ['type', 'status'],
    _sum: { quantity: true },
    _count: { _all: true },
  });

  const summary: IWipSummaryItem[] = grouped.map((g) => ({
    type: g.type,
    status: g.status,
    totalQuantity: g._sum.quantity || 0,
    count: g._count._all,
  }));

  await redisClient.set(WIP_CACHE_KEY, JSON.stringify(summary), 'EX', WIP_CACHE_TTL_SECONDS);

  return summary;
};

const getDashboardSummary = async (): Promise<IDashboardSummary> => {
  const wip = await getWipSummary();

  const achievedByType = await prisma.input.groupBy({
    by: ['type'],
    where: { status: 'ACCEPTED' },
    _sum: { quantity: true },
  });

  const demand = (Object.keys(DEMAND_TARGETS) as Array<keyof typeof DEMAND_TARGETS>).map((type) => ({
    type,
    targetQuantity: DEMAND_TARGETS[type],
    achievedQuantity: achievedByType.find((a) => a.type === type)?._sum.quantity || 0,
  }));

  return { wip, demand };
};

export const DashboardService = { getWipSummary, getDashboardSummary };
