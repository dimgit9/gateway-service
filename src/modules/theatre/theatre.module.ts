import { Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { TheatreClientGrpc } from './theatre.grpc';
import { TheatreController } from './theatre.controller';
import { AccountClientGrpc } from '../account/account.grpc';

@Module({
  imports: [GrpcModule.register(['THEATRE_PACKAGE', 'ACCOUNT_PACKAGE'])],
  controllers: [TheatreController],
  providers: [TheatreClientGrpc, AccountClientGrpc],
})
export class TheatreModule {}
