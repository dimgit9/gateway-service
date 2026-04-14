import { ApiProperty } from '@nestjs/swagger';
import { IsISO8601, IsOptional, IsString } from 'class-validator';

export class GetSeancesRequestDTO {
  @ApiProperty({
    description: 'Theatre ID to filter seances',
    example: 'kBvyZUTOl9NzwbueZPmbw',
    required: false,
  })
  @IsOptional()
  @IsString()
  theatreId?: string;

  @ApiProperty({
    description: 'Target Date (ISO or YYYY-MM-DD)',
    example: '2026-05-30',
    required: false,
  })
  @IsOptional()
  @IsISO8601()
  date?: string;
}
