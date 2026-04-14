import { Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { HallClientGrpc } from './hall.grpc';
import { HallController } from './hall.controller';

@Module({
  imports: [GrpcModule.register(['HALL_PACKAGE'])],
  controllers: [HallController],
  providers: [HallClientGrpc],
})
export class HallModule {}
