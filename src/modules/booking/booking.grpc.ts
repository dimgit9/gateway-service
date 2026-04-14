import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type BookingServiceClient } from '@dimgit9/contracts/gen/ts/booking';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class BookingClientGrpc extends AbstractGrpcClient<BookingServiceClient> {
  constructor(@InjectGrpcClient('BOOKING_PACKAGE') client: ClientGrpc) {
    super(client, 'BookingService');
  }
}
