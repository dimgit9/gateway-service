import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDTO {
  @ApiProperty({
    example: 'OK',
  })
  public status: string;

  @ApiProperty({
    example: '2026-01-24T16:37:50.057Z',
  })
  public timestamp: string;
}
