import { timestampToISO } from '@dimgit9/common';
import { Movie, MovieDetails } from '@dimgit9/contracts/gen/ts/movie';

export class MovieMapper {
  static toMovie(entity: MovieDetails | undefined) {
    if (!entity || !entity?.releaseDate) return entity;
    return {
      ...entity,
      releaseDate: timestampToISO(entity.releaseDate),
    };
  }

  static toListMovie(entity: Movie | undefined) {
    if (!entity || !entity?.releaseDate) return entity;
    return {
      ...entity,
      releaseDate: timestampToISO(entity.releaseDate),
    };
  }
}
