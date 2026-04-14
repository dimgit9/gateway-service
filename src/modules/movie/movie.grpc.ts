import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type MovieServiceClient } from '@dimgit9/contracts/gen/ts/movie';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class MovieClientGrpc extends AbstractGrpcClient<MovieServiceClient> {
  constructor(@InjectGrpcClient('MOVIE_PACKAGE') client: ClientGrpc) {
    super(client, 'MovieService');
  }
}
