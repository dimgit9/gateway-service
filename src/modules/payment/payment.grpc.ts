import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type PaymentServiceClient } from '@dimgit9/contracts/gen/ts/payment';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class PaymentClientGrpc extends AbstractGrpcClient<PaymentServiceClient> {
  constructor(@InjectGrpcClient('PAYMENT_PACKAGE') client: ClientGrpc) {
    super(client, 'PaymentService');
  }
}
