import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type SeanceServiceClient } from '@dimgit9/contracts/gen/ts/seance';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class SeanceClientGrpc extends AbstractGrpcClient<SeanceServiceClient> {
  constructor(@InjectGrpcClient('SEANCE_PACKAGE') client: ClientGrpc) {
    super(client, 'SeanceService');
  }
}
