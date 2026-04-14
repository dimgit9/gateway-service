import { Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';

import { CurrentUser, Protected } from '@/shared/decorators';
import { BookingClientGrpc } from './booking.grpc';

@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingClient: BookingClientGrpc) {}

  @ApiBearerAuth()
  @Protected()
  @Post()
  @HttpCode(HttpStatus.OK)
  async getUserBookings(@CurrentUser() userId: string) {
    const response = await this.bookingClient.call('getUserBookings', {
      userId,
    });

    return Array.isArray(response.bookings) ? response.bookings : [];
  }
}
