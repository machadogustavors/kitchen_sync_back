import { Inject, Injectable } from '@nestjs/common';
import type { AnalyticsRepository } from '../../domain/repositories/analytics.repository';
import { AnalyticsReport } from '../../domain/entities/analytics-report';
import { REPOSITORY_TOKENS } from '../../common/constants';

export interface GenerateReportCommand {
  restaurantId: string;
  start: Date;
  end: Date;
}

@Injectable()
export class AnalyticsService {
  constructor(
    @Inject(REPOSITORY_TOKENS.ANALYTICS)
    private readonly analyticsRepository: AnalyticsRepository,
  ) {}

  async generate(command: GenerateReportCommand): Promise<AnalyticsReport> {
    return this.analyticsRepository.generateReport(command.restaurantId, command.start, command.end);
  }
}
