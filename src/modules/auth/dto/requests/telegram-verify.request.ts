import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class TelegramVerifyRequestDTO {
  @ApiProperty({
    example:
      'ZjlkZDY4MzgtZjBkMS00MjFhLTgyZTctMWU3OTZkNmQyMjU0.MTc3NDA5MjYwMg.MTc3NDA5MzUwMg.d9b5cd698148031da34b466d18ff60611dca88c3d2e0f42f57c6c3e00a0efbb9',
  })
  @IsString()
  @IsNotEmpty()
  tgAuthResult: string;
}
