import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type AccountServiceClient } from '@dimgit9/contracts/gen/ts/account';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class AccountClientGrpc extends AbstractGrpcClient<AccountServiceClient> {
  constructor(@InjectGrpcClient('ACCOUNT_PACKAGE') client: ClientGrpc) {
    super(client, 'AccountService');
  }
}
