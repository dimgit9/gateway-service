import { ApiProperty } from '@nestjs/swagger';

import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTheatreRequestDTO {
  @ApiProperty({
    example: 'Aurora',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'Amsterdam',
  })
  @IsString()
  @IsNotEmpty()
  address: string;
}
