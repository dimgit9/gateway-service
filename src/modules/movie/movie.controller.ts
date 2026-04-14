import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
} from '@nestjs/common';

import { MovieClientGrpc } from './movie.grpc';
import { GetMoviesRequestDTO } from './dto';
import { MovieMapper } from './movie.mapper';

@Controller('movies')
export class MovieController {
  constructor(private readonly client: MovieClientGrpc) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll(@Query() dto: GetMoviesRequestDTO) {
    const response = await this.client.call('listMovies', dto);

    return Array.isArray(response.movies)
      ? response.movies.map((movie) => MovieMapper.toListMovie(movie))
      : [];
  }

  @Get(':slug')
  @HttpCode(HttpStatus.OK)
  async getBySlug(@Param('slug') slug: string) {
    const { movie } = await this.client.call('getMovie', { slug });
    return MovieMapper.toMovie(movie);
  }
}
