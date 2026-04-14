import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';

enum SeatType {
  CHAIR = 'chair',
  SOFA2 = 'sofa2',
  SOFA3 = 'sofa3',
}

class RowConfig {
  @ApiProperty({
    example: 1,
  })
  @IsNumber()
  row: number;

  @ApiProperty({
    example: 15,
  })
  @IsNumber()
  columns: number;

  @ApiProperty({
    example: SeatType.CHAIR,
    enum: SeatType,
  })
  @IsEnum(SeatType)
  type: SeatType;

  @ApiProperty({
    example: 2500,
  })
  @IsInt()
  price: number;
}

export class CreateHallRequestDTO {
  @ApiProperty({
    example: 'Зал 1',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'kBvyZUTOl9NzwbueZPmbw',
  })
  @IsString()
  @IsNotEmpty()
  theatreId: string;

  @ApiProperty({
    type: [RowConfig],
    example: [
      {
        row: 1,
        columns: 16,
        type: SeatType.CHAIR,
        price: 2500,
      },
      {
        row: 2,
        columns: 16,
        type: SeatType.CHAIR,
        price: 2500,
      },
      {
        row: 3,
        columns: 8,
        type: SeatType.SOFA2,
        price: 4500,
      },
    ],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => RowConfig)
  layout: RowConfig[];
}
