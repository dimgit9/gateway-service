import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsString,
  IsNumberString,
  Length,
  Validate,
} from 'class-validator';

import { IdentifierValidator } from '@/shared/validators/identifier.validator';
import { IdentifierType } from './identifier-type.enum';

export class VerifyOtpRequestDTO {
  @ApiProperty({
    example: '+77079190022',
  })
  @IsString()
  @Validate(IdentifierValidator)
  public identifier: string;

  @ApiProperty({
    example: '023123',
  })
  @IsNumberString()
  @IsNotEmpty()
  @Length(6, 6)
  public code: string;

  @ApiProperty({
    example: IdentifierType.PHONE,
    enum: IdentifierType,
  })
  @IsEnum(IdentifierType)
  public type: IdentifierType;
}
