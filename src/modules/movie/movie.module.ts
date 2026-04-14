import { Module } from '@nestjs/common';
import { GrpcModule } from '@dimgit9/common';

import { MovieClientGrpc } from './movie.grpc';
import { MovieController } from './movie.controller';

@Module({
  imports: [GrpcModule.register(['MOVIE_PACKAGE'])],
  controllers: [MovieController],
  providers: [MovieClientGrpc],
})
export class MovieModule {}
