import { ValidationPipeOptions } from '@nestjs/common';

export function getValidationPipeConfig(): ValidationPipeOptions {
  return {
    transform: true,
    whitelist: true, // deletes extra fields on req
  };
}
