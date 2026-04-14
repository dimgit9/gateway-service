import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class PatchUserRequestDTO {
  @ApiProperty({
    example: 'Anton Chigurh',
  })
  @IsString()
  @IsNotEmpty()
  name: string;
}
