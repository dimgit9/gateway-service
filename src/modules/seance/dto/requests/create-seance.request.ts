import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateSeanceRequestDTO {
  @ApiProperty({
    example: '00fdc60d-3382-420f-a633-947ad8fca769',
  })
  @IsNotEmpty()
  @IsString()
  movieId: string;

  @ApiProperty({
    example: '1fq0LB_wXQ_77LpwVTHpU',
  })
  @IsNotEmpty()
  @IsString()
  hallId: string;

  @ApiProperty({
    example: '2026-05-30 16:30:00.000',
  })
  @IsNotEmpty()
  @IsDateString()
  startAt: string;

  @ApiProperty({
    example: '2026-05-30 19:30:00.000',
  })
  @IsNotEmpty()
  @IsDateString()
  endAt: string;
}
