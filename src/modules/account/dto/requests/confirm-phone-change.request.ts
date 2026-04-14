import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumberString, Length, Matches } from 'class-validator';

export class ConfirmPhoneChangeRequestDTO {
  @ApiProperty({
    example: '+77079190022',
  })
  @IsNotEmpty()
  @Matches(/^\+?\d{10,15}$/)
  phone: string;

  @ApiProperty({
    example: '023123',
  })
  @IsNumberString()
  @IsNotEmpty()
  @Length(6, 6)
  public code: string;
}
