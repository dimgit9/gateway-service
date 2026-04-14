import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { PaymentClientGrpc } from './payment.grpc';
import { InitPaymentRequestDTO } from './dto';
import { CurrentUser, Protected } from '@/shared/decorators';

@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentClient: PaymentClientGrpc) {}

  @ApiOperation({
    summary: 'Init payment',
  })
  @ApiBearerAuth()
  @Protected()
  @Post()
  @HttpCode(HttpStatus.OK)
  initPayment(
    @Body() dto: InitPaymentRequestDTO,
    @CurrentUser() userId: string,
  ) {
    return this.paymentClient.call('createPayment', { ...dto, userId });
  }
}
