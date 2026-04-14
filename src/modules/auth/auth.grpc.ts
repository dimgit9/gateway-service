import { Injectable } from '@nestjs/common';
import { InjectGrpcClient } from '@dimgit9/common';
import type { AuthServiceClient } from '@dimgit9/contracts/gen/ts/auth';

import { type ClientGrpc } from '@nestjs/microservices';
import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';

@Injectable()
export class AuthClientGrpc extends AbstractGrpcClient<AuthServiceClient> {
  constructor(@InjectGrpcClient('AUTH_PACKAGE') client: ClientGrpc) {
    super(client, 'AuthService');
  }
}
