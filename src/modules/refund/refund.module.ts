import { Global, Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { RefundClientGrpc } from './refund.grpc';
import { RefundController } from './refund.controller';

@Global()
@Module({
  imports: [GrpcModule.register(['REFUND_PACKAGE'])],
  controllers: [RefundController],
  providers: [RefundClientGrpc],
  exports: [RefundClientGrpc],
})
export class RefundModule {}
