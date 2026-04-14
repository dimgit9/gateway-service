import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type TheatreServiceClient } from '@dimgit9/contracts/gen/ts/theatre';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class TheatreClientGrpc extends AbstractGrpcClient<TheatreServiceClient> {
  constructor(@InjectGrpcClient('THEATRE_PACKAGE') client: ClientGrpc) {
    super(client, 'TheatreService');
  }
}
