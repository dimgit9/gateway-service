import { Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { WebhookController } from './webhook.controller';
import { PaymentClientGrpc } from '../payment/payment.grpc';
import { RefundClientGrpc } from '../refund/refund.grpc';

@Module({
  imports: [GrpcModule.register(['PAYMENT_PACKAGE', 'REFUND_PACKAGE'])],
  controllers: [WebhookController],
  providers: [PaymentClientGrpc, RefundClientGrpc],
})
export class WebhookModule {}
