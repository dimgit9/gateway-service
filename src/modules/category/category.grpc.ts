import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { type CategoryServiceClient } from '@dimgit9/contracts/gen/ts/category';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';
import { InjectGrpcClient } from '@dimgit9/common';

@Injectable()
export class CategoryClientGrpc extends AbstractGrpcClient<CategoryServiceClient> {
  constructor(@InjectGrpcClient('CATEGORY_PACKAGE') client: ClientGrpc) {
    super(client, 'CategoryService');
  }
}
