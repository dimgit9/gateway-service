import { Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { CategoryClientGrpc } from './category.grpc';
import { CategoryController } from './category.controller';

@Module({
  imports: [GrpcModule.register(['CATEGORY_PACKAGE'])],
  controllers: [CategoryController],
  providers: [CategoryClientGrpc],
})
export class CategoryModule {}
