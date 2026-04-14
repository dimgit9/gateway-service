import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { CurrentUser, Protected } from '@/shared/decorators';
import { RefundClientGrpc } from './refund.grpc';
import { CreateRefundRequestDTO } from './dto';

@Controller('refund')
export class RefundController {
  constructor(private readonly refundClient: RefundClientGrpc) {}

  @ApiOperation({
    summary: 'Init refund',
  })
  @ApiBearerAuth()
  @Protected()
  @Post()
  @HttpCode(HttpStatus.OK)
  initRefund(
    @Body() dto: CreateRefundRequestDTO,
    @CurrentUser() userId: string,
  ) {
    return this.refundClient.call('createRefund', {
      bookingId: dto.bookingId,
      userId,
    });
  }
}
