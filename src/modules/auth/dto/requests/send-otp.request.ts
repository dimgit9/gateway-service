import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString, Validate } from 'class-validator';

import { IdentifierValidator } from '@/shared/validators/identifier.validator';
import { IdentifierType } from './identifier-type.enum';

export class SendOtpRequestDTO {
  @ApiProperty({
    example: '+77079190022',
  })
  @IsString()
  @Validate(IdentifierValidator)
  public identifier: string;

  @ApiProperty({
    example: IdentifierType.PHONE,
    enum: IdentifierType,
  })
  @IsEnum(IdentifierType)
  public type: IdentifierType;
}
