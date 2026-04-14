import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { AccountClientGrpc } from './account.grpc';
import {
  ConfirmEmailChangeRequestDTO,
  ConfirmPhoneChangeRequestDTO,
  InitEmailChangeRequestDTO,
  InitPhoneChangeRequestDTO,
} from './dto';
import { CurrentUser, Protected } from '@/shared/decorators';

@Controller('account')
export class AccountController {
  constructor(private readonly accountClient: AccountClientGrpc) {}

  @ApiOperation({
    summary: 'Init email change',
    description: 'Sends a confirmation code to a new email address',
  })
  @ApiBearerAuth()
  @Protected()
  @Post('email/init')
  @HttpCode(HttpStatus.OK)
  initEmailChange(
    @Body() dto: InitEmailChangeRequestDTO,
    @CurrentUser() userId: string,
  ) {
    return this.accountClient.call('initEmailChange', { ...dto, userId });
  }

  @ApiOperation({
    summary: 'Confirm email change',
    description: 'Verifies confirmation code and updates user email',
  })
  @ApiBearerAuth()
  @Protected()
  @Post('email/confirm')
  @HttpCode(HttpStatus.OK)
  confirmEmailChange(
    @Body() dto: ConfirmEmailChangeRequestDTO,
    @CurrentUser() userId: string,
  ) {
    return this.accountClient.call('confirmEmailChange', { ...dto, userId });
  }

  @ApiOperation({
    summary: 'Init phone change',
    description: 'Sends a confirmation code to a new phone',
  })
  @ApiBearerAuth()
  @Protected()
  @Post('phone/init')
  @HttpCode(HttpStatus.OK)
  initPhoneChange(
    @Body() dto: InitPhoneChangeRequestDTO,
    @CurrentUser() userId: string,
  ) {
    return this.accountClient.call('initPhoneChange', { ...dto, userId });
  }

  @ApiOperation({
    summary: 'Confirm phone change',
    description: 'Verifies confirmation code and updates user phone',
  })
  @ApiBearerAuth()
  @Protected()
  @Post('phone/confirm')
  @HttpCode(HttpStatus.OK)
  confirmPhoneChange(
    @Body() dto: ConfirmPhoneChangeRequestDTO,
    @CurrentUser() userId: string,
  ) {
    return this.accountClient.call('confirmPhoneChange', { ...dto, userId });
  }
}
