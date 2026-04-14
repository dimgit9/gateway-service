import { Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { SeatClientGrpc } from './seat.grpc';
import { SeatController } from './seat.controller';

@Module({
  imports: [GrpcModule.register(['SEAT_PACKAGE'])],
  controllers: [SeatController],
  providers: [SeatClientGrpc],
})
export class SeatModule {}
