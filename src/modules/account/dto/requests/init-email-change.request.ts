import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class InitEmailChangeRequestDTO {
  @ApiProperty({
    example: 'vito.corleone@dimgit.com',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;
}
