import { Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { UsersClientGrpc } from './users.grpc';
import { UsersController } from './users.controller';
import { MediaClientGrpc } from '../media/media.grpc';

@Module({
  imports: [GrpcModule.register(['USERS_PACKAGE', 'MEDIA_PACKAGE'])],
  controllers: [UsersController],
  providers: [UsersClientGrpc, MediaClientGrpc],
  exports: [UsersClientGrpc],
})
export class UsersModule {}
