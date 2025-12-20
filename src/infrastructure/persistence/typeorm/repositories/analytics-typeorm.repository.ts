import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { AnalyticsRepository } from '../../../../domain/repositories/analytics.repository';
import { AnalyticsReport, DailySalesMetric, ProductPerformance } from '../../../../domain/entities/analytics-report';
import { OrderEntity } from '../entities/order.entity';
import { OrderItemEntity } from '../entities/order-item.entity';
import { Money } from '../../../../domain/value-objects/money.vo';

interface ProductPerformanceRow {
  menu_item_id: string;
  item_name: string;
  total_quantity: string;
  gross_revenue_cents: string;
  average_prep_time: string | null;
}

interface DailySalesRow {
  sales_date: string;
  total_orders: string;
  gross_revenue_cents: string;
}

@Injectable()
export class AnalyticsTypeOrmRepository implements AnalyticsRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepository: Repository<OrderEntity>,
    @InjectRepository(OrderItemEntity)
    private readonly orderItemRepository: Repository<OrderItemEntity>,
  ) {}

  async generateReport(restaurantId: string, start: Date, end: Date): Promise<AnalyticsReport> {
    const productPerformance = await this.productPerformance(restaurantId, start, end);
    const dailySales = await this.dailySales(restaurantId, start, end);

    return new AnalyticsReport(restaurantId, new Date(), start, end, productPerformance, dailySales);
  }

  private async productPerformance(restaurantId: string, start: Date, end: Date): Promise<ProductPerformance[]> {
    const rows = (await this.orderItemRepository
      .createQueryBuilder('item')
      .innerJoin('item.order', 'order')
      .where('order.restaurantId = :restaurantId', { restaurantId })
      .andWhere('order.createdAt BETWEEN :start AND :end', { start, end })
      .select('item.menuItemId', 'menu_item_id')
      .addSelect('item.itemName', 'item_name')
      .addSelect('SUM(item.quantity)', 'total_quantity')
      .addSelect('SUM(item.quantity * item.unitPriceInCents)', 'gross_revenue_cents')
      .addSelect('AVG(menu.prepTimeMinutes)', 'average_prep_time')
      .leftJoin('item.menuItem', 'menu')
      .groupBy('item.menuItemId')
      .addGroupBy('item.itemName')
      .getRawMany<ProductPerformanceRow>()) ?? [];

    return rows.map((row) => ({
      menuItemId: row.menu_item_id,
      menuItemName: row.item_name,
      totalQuantity: Number(row.total_quantity ?? 0),
      grossRevenue: Money.fromCents(Number(row.gross_revenue_cents ?? 0)),
      averagePreparationTimeMinutes: row.average_prep_time ? Number(row.average_prep_time) : 0,
    }));
  }

  private async dailySales(restaurantId: string, start: Date, end: Date): Promise<DailySalesMetric[]> {
    const rows = (await this.orderRepository
      .createQueryBuilder('order')
      .where('order.restaurantId = :restaurantId', { restaurantId })
      .andWhere('order.createdAt BETWEEN :start AND :end', { start, end })
      .select("TO_CHAR(order.createdAt, 'YYYY-MM-DD')", 'sales_date')
      .addSelect('COUNT(DISTINCT order.id)', 'total_orders')
      .addSelect(
        'SUM(order.serviceFeeInCents + order.deliveryFeeInCents - order.discountInCents)',
        'gross_revenue_cents',
      )
      .groupBy("TO_CHAR(order.createdAt, 'YYYY-MM-DD')")
      .orderBy('sales_date', 'ASC')
      .getRawMany<DailySalesRow>()) ?? [];

    return rows.map((row) => {
      const totalOrders = Number(row.total_orders ?? 0);
      const grossRevenue = Money.fromCents(Number(row.gross_revenue_cents ?? 0));
      const averageTicket = totalOrders > 0 ? grossRevenue.multiply(1 / totalOrders) : Money.from(0);

      return {
        date: row.sales_date,
        totalOrders,
        grossRevenue,
        averageTicket,
      };
    });
  }
}
