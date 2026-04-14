import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { InjectGrpcClient } from '@dimgit9/common';
import type { UsersServiceClient } from '@dimgit9/contracts/gen/ts/users';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';

@Injectable()
export class UsersClientGrpc extends AbstractGrpcClient<UsersServiceClient> {
  constructor(@InjectGrpcClient('USERS_PACKAGE') client: ClientGrpc) {
    super(client, 'UsersService');
  }
}
