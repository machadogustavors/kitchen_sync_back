import { Money } from '../value-objects/money.vo';

export interface ProductPerformance {
  menuItemId: string;
  menuItemName: string;
  totalQuantity: number;
  grossRevenue: Money;
  averagePreparationTimeMinutes: number;
}

export interface DailySalesMetric {
  date: string;
  totalOrders: number;
  grossRevenue: Money;
  averageTicket: Money;
}

export class AnalyticsReport {
  constructor(
    public readonly restaurantId: string,
    public readonly generatedAt: Date,
    public readonly periodStart: Date,
    public readonly periodEnd: Date,
    public readonly productPerformance: ProductPerformance[],
    public readonly dailySales: DailySalesMetric[],
  ) {}
}
