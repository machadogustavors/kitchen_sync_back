import { AnalyticsReport } from '../entities/analytics-report';

export interface AnalyticsRepository {
  generateReport(restaurantId: string, start: Date, end: Date): Promise<AnalyticsReport>;
}
