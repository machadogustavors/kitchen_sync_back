import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PaymentService } from '../../../application/payments/payment.service';
import { AuthorizePaymentDto, CapturePaymentDto, PaymentResponse, RefundPaymentDto } from '../dto/payment.dto';

@Controller('restaurants/:restaurantId/payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('authorize')
  async authorize(
    @Param('restaurantId') restaurantId: string,
    @Body() dto: AuthorizePaymentDto,
  ): Promise<PaymentResponse> {
    const payment = await this.paymentService.authorize({
      restaurantId,
      orderId: dto.orderId,
      method: dto.method,
      amount: dto.amount,
      tokenizedCard: dto.tokenizedCard,
      customerId: dto.customerId,
    });
    return PaymentResponse.fromDomain(payment);
  }

  @Post('capture')
  async capture(@Body() dto: CapturePaymentDto): Promise<PaymentResponse> {
    const payment = await this.paymentService.capture({ paymentId: dto.paymentId });
    return PaymentResponse.fromDomain(payment);
  }

  @Post('refund')
  async refund(@Body() dto: RefundPaymentDto): Promise<PaymentResponse> {
    const payment = await this.paymentService.refund({ paymentId: dto.paymentId, amount: dto.amount });
    return PaymentResponse.fromDomain(payment);
  }

  @Get('order/:orderId')
  async findByOrder(@Param('orderId') orderId: string): Promise<PaymentResponse[]> {
    const payments = await this.paymentService.findByOrder(orderId);
    return payments.map(PaymentResponse.fromDomain);
  }
}
