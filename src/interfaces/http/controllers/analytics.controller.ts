import { Body, Controller, Param, Post } from '@nestjs/common';
import { AnalyticsService } from '../../../application/analytics/analytics.service';
import { AnalyticsReportResponse, GenerateAnalyticsDto } from '../dto/analytics.dto';

@Controller('restaurants/:restaurantId/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('report')
  async generate(
    @Param('restaurantId') restaurantId: string,
    @Body() dto: GenerateAnalyticsDto,
  ): Promise<AnalyticsReportResponse> {
    const report = await this.analyticsService.generate({
      restaurantId,
      start: new Date(dto.start),
      end: new Date(dto.end),
    });

    return AnalyticsReportResponse.fromDomain(report);
  }
}
