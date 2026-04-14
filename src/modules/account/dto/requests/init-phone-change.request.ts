import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, Matches } from 'class-validator';

export class InitPhoneChangeRequestDTO {
  @ApiProperty({
    example: '+77079190022',
  })
  @IsNotEmpty()
  @Matches(/^\+?\d{10,15}$/)
  phone: string;
}
