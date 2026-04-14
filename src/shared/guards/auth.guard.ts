import { PassportService } from '@dimgit9/passport';
import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user: {
    id: string;
  };
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly passportService: PassportService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    const token = this.extractToken(request);

    const result = this.passportService.verify(token);

    if (!result.valid) {
      throw new UnauthorizedException(result.reason);
    }

    request.user = {
      id: result.userId!,
    };

    return true;
  }

  private extractToken(request: Request) {
    const header = request.headers.authorization;

    if (!header) {
      throw new UnauthorizedException('Authorization header is missing');
    }

    if (!header.startsWith('Bearer')) {
      throw new UnauthorizedException('Invalid header');
    }

    const token = header.replace(/^Bearer\s+/i, '').trim();

    if (!token) throw new UnauthorizedException('Token is empty');

    return token;
  }
}
