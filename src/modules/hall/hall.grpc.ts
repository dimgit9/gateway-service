import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type HallServiceClient } from '@dimgit9/contracts/gen/ts/hall';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class HallClientGrpc extends AbstractGrpcClient<HallServiceClient> {
  constructor(@InjectGrpcClient('HALL_PACKAGE') client: ClientGrpc) {
    super(client, 'HallService');
  }
}
