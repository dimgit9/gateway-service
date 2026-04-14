import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type SeatServiceClient } from '@dimgit9/contracts/gen/ts/seat';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class SeatClientGrpc extends AbstractGrpcClient<SeatServiceClient> {
  constructor(@InjectGrpcClient('SEAT_PACKAGE') client: ClientGrpc) {
    super(client, 'SeatService');
  }
}
