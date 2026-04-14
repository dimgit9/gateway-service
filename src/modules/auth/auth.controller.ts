import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import type { Request, Response } from 'express';

import {
  SendOtpRequestDTO,
  TelegramFinalizeRequestDTO,
  TelegramVerifyRequestDTO,
  VerifyOtpRequestDTO,
} from './dto';
import { AuthClientGrpc } from './auth.grpc';
import { ConfigService } from '@nestjs/config';

// import { CurrentUser, Protected } from '@/shared/decorators';

// enum Role {
//   USER = 0,
//   ADMIN = 1,
//   UNRECOGNIZED = -1,
// }

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authClient: AuthClientGrpc,
    private readonly configService: ConfigService,
  ) {}

  @ApiOperation({
    summary: 'Send otp code',
    description: 'Sends a verification code to phone or email',
  })
  @Post('otp/send')
  @HttpCode(HttpStatus.OK)
  sendOtp(@Body() dto: SendOtpRequestDTO) {
    return this.authClient.call('sendOtp', dto);
  }

  @ApiOperation({
    summary: 'Verify otp code',
    description: 'Verifies code by phone or email',
  })
  @Post('otp/verify')
  @HttpCode(HttpStatus.OK)
  async verifyOtp(
    @Body() dto: VerifyOtpRequestDTO,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { accessToken, refreshToken } = await this.authClient.call(
      'verifyOtp',
      dto,
    );

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure:
        this.configService.getOrThrow<string>('NODE_ENV') !== 'development',
      domain: this.configService.getOrThrow<string>('COOKIES_DOMAIN'),
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return { accessToken };
  }

  @ApiOperation({
    summary: 'Refresh access token',
    description: 'Renew access token using refresh token from cookies',
  })
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const refreshToken = req.cookies?.refreshToken as string;

    const { accessToken, refreshToken: newRefreshToken } =
      await this.authClient.call('refresh', { refreshToken });

    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure:
        this.configService.getOrThrow<string>('NODE_ENV') !== 'development',
      domain: this.configService.getOrThrow<string>('COOKIES_DOMAIN'),
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return { accessToken };
  }

  @ApiOperation({
    summary: 'Logout',
    description: 'Clears the refresh token cookie and logs the user out',
  })
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@Res({ passthrough: true }) res: Response) {
    res.cookie('refreshToken', '', {
      httpOnly: true,
      secure:
        this.configService.getOrThrow<string>('NODE_ENV') !== 'development',
      domain: this.configService.getOrThrow<string>('COOKIES_DOMAIN'),
      sameSite: 'lax',
      expires: new Date(0),
    });

    return { ok: true };
  }

  @Get('telegram')
  @HttpCode(HttpStatus.OK)
  telegramInit() {
    return this.authClient.call('telegramInit', {});
  }

  @Post('telegram/verify')
  @HttpCode(HttpStatus.OK)
  async telegramVerify(
    @Body() dto: TelegramVerifyRequestDTO,
    @Res({ passthrough: true }) res: Response,
  ) {
    const query = JSON.parse(atob(dto.tgAuthResult));

    console.log('TELEGRAM decoded', query);

    const result = await this.authClient.call('telegramVerify', { query });

    if ('url' in result && result.url) return result;

    if (result.accessToken && result.refreshToken) {
      const { accessToken, refreshToken } = result;

      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure:
          this.configService.getOrThrow<string>('NODE_ENV') !== 'development',
        domain: this.configService.getOrThrow<string>('COOKIES_DOMAIN'),
        sameSite: 'lax',
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });

      return {
        accessToken,
      };
    }

    throw new UnauthorizedException('Invalid Telegram login response');
  }

  @Post('telegram/finalize')
  @HttpCode(HttpStatus.OK)
  async finalizeTelegramLogin(
    @Body() dto: TelegramFinalizeRequestDTO,
    @Res({
      passthrough: true,
    })
    res: Response,
  ) {
    const { sessionId } = dto;

    const { accessToken, refreshToken } = await this.authClient.call(
      'telegramConsume',
      { sessionId },
    );

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure:
        this.configService.getOrThrow<string>('NODE_ENV') !== 'development',
      domain: this.configService.getOrThrow<string>('COOKIES_DOMAIN'),
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return {
      accessToken,
    };
  }

  // @ApiOperation({
  //   summary: 'Account',
  //   description: 'Get account',
  // })
  // @ApiBearerAuth()
  // @Get('account')
  // @Protected(Role.ADMIN)
  // getAccount(@CurrentUser() userId: string) {
  //   return { id: userId };
  // }
}
