import { Injectable } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';
import { InjectGrpcClient } from '@dimgit9/common';
import type { MediaServiceClient } from '@dimgit9/contracts/gen/ts/media';

import { AbstractGrpcClient } from '@/shared/grpc/abstract-grpc.client';

@Injectable()
export class MediaClientGrpc extends AbstractGrpcClient<MediaServiceClient> {
  constructor(@InjectGrpcClient('MEDIA_PACKAGE') client: ClientGrpc) {
    super(client, 'MediaService');
  }
}
