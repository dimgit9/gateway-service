import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GetMeResponse {
  @ApiProperty({
    example: 'd6413cbb-0755-4e90-bda7-dc1b9537e75d',
  })
  id: string;

  @ApiPropertyOptional({
    example: 'Anton Chigurh',
  })
  name: string;

  @ApiProperty({
    example: '+77777777777',
  })
  phone: string;

  @ApiPropertyOptional({
    example: 'https://cdn.dimgit.com/users/d6413cbb07554e9-bda7dc1b9537e75d',
  })
  avatar: string;
}
