import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type RefundServiceClient } from '@dimgit9/contracts/gen/ts/refund';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class RefundClientGrpc extends AbstractGrpcClient<RefundServiceClient> {
  constructor(@InjectGrpcClient('REFUND_PACKAGE') client: ClientGrpc) {
    super(client, 'RefundService');
  }
}
