import { IsDateString } from 'class-validator';
import { AnalyticsReport } from '../../../domain/entities/analytics-report';

export class GenerateAnalyticsDto {
  @IsDateString()
  start!: string;

  @IsDateString()
  end!: string;
}

export class ProductPerformanceResponse {
  menuItemId!: string;
  menuItemName!: string;
  totalQuantity!: number;
  grossRevenue!: number;
  averagePreparationTimeMinutes!: number;
}

export class DailySalesResponse {
  date!: string;
  totalOrders!: number;
  grossRevenue!: number;
  averageTicket!: number;
}

export class AnalyticsReportResponse {
  restaurantId!: string;
  generatedAt!: Date;
  periodStart!: Date;
  periodEnd!: Date;
  productPerformance!: ProductPerformanceResponse[];
  dailySales!: DailySalesResponse[];

  static fromDomain(report: AnalyticsReport): AnalyticsReportResponse {
    const response = new AnalyticsReportResponse();
    response.restaurantId = report.restaurantId;
    response.generatedAt = report.generatedAt;
    response.periodStart = report.periodStart;
    response.periodEnd = report.periodEnd;
    response.productPerformance = report.productPerformance.map((item) => ({
      menuItemId: item.menuItemId,
      menuItemName: item.menuItemName,
      totalQuantity: item.totalQuantity,
      grossRevenue: item.grossRevenue.toNumber(),
      averagePreparationTimeMinutes: item.averagePreparationTimeMinutes,
    }));
    response.dailySales = report.dailySales.map((metric) => ({
      date: metric.date,
      totalOrders: metric.totalOrders,
      grossRevenue: metric.grossRevenue.toNumber(),
      averageTicket: metric.averageTicket.toNumber(),
    }));
    return response;
  }
}
