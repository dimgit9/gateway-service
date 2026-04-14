import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRefundRequestDTO {
  @ApiProperty({
    example: '',
  })
  @IsString()
  @IsNotEmpty()
  bookingId: string;
}
