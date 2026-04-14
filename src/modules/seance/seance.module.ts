import { Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { SeanceClientGrpc } from './seance.grpc';
import { SeanceController } from './seance.controller';
import { AccountClientGrpc } from '../account/account.grpc';

@Module({
  imports: [GrpcModule.register(['SEANCE_PACKAGE', 'ACCOUNT_PACKAGE'])],
  controllers: [SeanceController],
  providers: [SeanceClientGrpc, AccountClientGrpc],
})
export class SeanceModule {}
