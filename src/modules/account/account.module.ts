import { Global, Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { AccountClientGrpc } from './account.grpc';
import { AccountController } from './account.controller';

@Global()
@Module({
  imports: [GrpcModule.register(['ACCOUNT_PACKAGE'])],
  controllers: [AccountController],
  providers: [AccountClientGrpc],
  exports: [AccountClientGrpc],
})
export class AccountModule {}
