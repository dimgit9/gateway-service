import { Global, Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { BookingClientGrpc } from './booking.grpc';
import { BookingController } from './booking.controller';

@Global()
@Module({
  imports: [GrpcModule.register(['BOOKING_PACKAGE'])],
  controllers: [BookingController],
  providers: [BookingClientGrpc],
  exports: [BookingClientGrpc],
})
export class BookingModule {}
