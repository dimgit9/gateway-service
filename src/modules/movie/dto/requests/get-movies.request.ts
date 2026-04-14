import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class GetMoviesRequestDTO {
  @ApiProperty({
    example: 'classic',
    required: false,
  })
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: unknown }) => {
    if (typeof value !== 'string') return String(value).trim();
    return value.trim();
  })
  category: string;

  @ApiProperty({
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => {
    return value === 'true' ? true : false;
  })
  random: boolean;

  @ApiProperty({
    example: 1,
  })
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  @Transform(({ value }) => {
    return value !== undefined ? Number(value) : undefined;
  })
  limit: number;
}
