import {
  ValidationArguments,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from 'class-validator';

import { SendOtpRequestDTO, IdentifierType } from '@/modules/auth/dto';

@ValidatorConstraint({
  name: 'IdentifierValidator',
  async: false,
})
export class IdentifierValidator implements ValidatorConstraintInterface {
  validate(value: string, args: ValidationArguments): boolean {
    const payload = args.object as SendOtpRequestDTO;

    if (payload.type === IdentifierType.EMAIL) {
      return (
        typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      );
    } else if (payload.type === IdentifierType.PHONE) {
      return typeof value === 'string' && /^\+?\d{10,15}$/.test(value);
    }

    return false;
  }

  defaultMessage(args: ValidationArguments): string {
    const payload = args.object as SendOtpRequestDTO;

    if (payload.type === IdentifierType.EMAIL)
      return 'Identifier must be a valid email';
    else if (payload.type === IdentifierType.PHONE)
      return 'Identifier must a valid phone number';

    return 'Invalid identifier';
  }
}
