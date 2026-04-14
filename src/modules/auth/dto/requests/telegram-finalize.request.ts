import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class TelegramFinalizeRequestDTO {
  @ApiProperty({
    example: '21a0885dee191ae17d1842',
  })
  @IsString()
  @IsNotEmpty()
  sessionId: string;
}
