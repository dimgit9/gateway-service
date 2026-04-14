import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class SeatDTO {
  @IsString()
  seatId: string;

  @IsInt()
  price: number;
}

export class InitPaymentRequestDTO {
  @ApiProperty({
    example: '7-mGbM0l6NUSJ9iMeToWS',
  })
  @IsString()
  @IsNotEmpty()
  seanceId: string;

  @ApiProperty({
    type: [SeatDTO],
    example: [
      {
        seatId: '5LVTDOXDz_FMFKvA5xEKu',
        price: 2500,
      },
    ],
  })
  @IsArray()
  @ValidateNested({
    each: true,
  })
  @Type(() => SeatDTO)
  seats: SeatDTO[];

  @ApiProperty({
    example: false,
  })
  @IsBoolean()
  @IsNotEmpty()
  savePaymentMethod: boolean;

  @IsString()
  @IsOptional()
  paymentMethodId: string;
}
