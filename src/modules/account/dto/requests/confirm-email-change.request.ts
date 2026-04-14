import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumberString, Length } from 'class-validator';

export class ConfirmEmailChangeRequestDTO {
  @ApiProperty({
    example: 'vito.corleone@dimgit.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: '023123',
  })
  @IsNumberString()
  @IsNotEmpty()
  @Length(6, 6)
  public code: string;
}
