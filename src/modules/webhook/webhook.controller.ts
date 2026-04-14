import {
  BadRequestException,
  Body,
  Controller,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  type RawBodyRequest,
  Req,
} from '@nestjs/common';

import { PaymentClientGrpc } from '../payment/payment.grpc';
import { RefundClientGrpc } from '../refund/refund.grpc';

@Controller('webhook')
export class WebhookController {
  constructor(
    private readonly paymentClient: PaymentClientGrpc,
    private readonly refundClient: RefundClientGrpc,
  ) {}

  @Post('stripe')
  @HttpCode(HttpStatus.OK)
  async handleStripe(
    @Req() req: RawBodyRequest<Request>,
    @Body()
    body: { type?: string; data?: { object?: { id: string; status: string } } },
    @Headers('stripe-signature') signature: string | undefined,
  ) {
    if (!signature) {
      throw new BadRequestException('Missing stripe-signature header');
    }

    const event = body?.type;

    if (event?.startsWith('checkout.')) {
      if (!req.rawBody) {
        throw new BadRequestException('Missing payment event request raw body');
      }

      await this.paymentClient.call('processStripePaymentEvent', {
        rawBody: req.rawBody,
        signature,
      });
    } else if (event?.startsWith('refund.')) {
      const providerRefundId = body.data?.object?.id;
      const status = body.data?.object?.status;

      if (!providerRefundId || !status) {
        throw new BadRequestException('Missing refund event payload fields');
      }

      await this.refundClient.call('processRefundEvent', {
        event,
        providerRefundId,
        status,
      });
    }
  }
}
