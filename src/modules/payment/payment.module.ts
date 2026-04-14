import { Global, Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { PaymentClientGrpc } from './payment.grpc';
import { PaymentController } from './payment.controller';

@Global()
@Module({
  imports: [GrpcModule.register(['PAYMENT_PACKAGE'])],
  controllers: [PaymentController],
  providers: [PaymentClientGrpc],
  exports: [PaymentClientGrpc],
})
export class PaymentModule {}
