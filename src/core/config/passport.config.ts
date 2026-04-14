import { ConfigService } from '@nestjs/config';
import { PassportOptions } from '@dimgit9/passport';

export function getPassportConfig(
  configService: ConfigService,
): PassportOptions {
  const secretKey = configService.getOrThrow<string>('PASSPORT_SECRET_KEY');

  if (!secretKey) {
    throw new Error(
      '"secretKey" is required but was not set. Check your env setup.',
    );
  }

  return { secretKey };
}
