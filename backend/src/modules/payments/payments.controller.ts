import { Controller, Post, Body, UseGuards, ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('payments')
@Controller('payments')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create-intent')
  @ApiOperation({ summary: 'Create payment intent' })
  async createIntent(@Body() dto: { amount: number; currency: string }) {
    const intent = await this.paymentsService.createPaymentIntent(dto.amount, dto.currency);
    return { data: intent };
  }

  @Post('webhook')
  @ApiOperation({ summary: 'Handle payment webhook' })
  async webhook(@Body() event: any) {
    await this.paymentsService.handleWebhook(event);
    return { success: true };
  }
}
