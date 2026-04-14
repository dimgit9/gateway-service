import { Controller, Get, HttpCode, HttpStatus, Param } from '@nestjs/common';

import { SeatClientGrpc } from './seat.grpc';

@Controller('seats')
export class SeatController {
  constructor(private readonly seatClient: SeatClientGrpc) {}

  @Get(':hall_id/:seance_id')
  @HttpCode(HttpStatus.OK)
  async list(
    @Param('hall_id') hallId: string,
    @Param('seance_id') seanceId: string,
  ) {
    const response = await this.seatClient.call('listSeats', {
      hallId,
      seanceId,
    });

    return Array.isArray(response.seats) ? response.seats : [];
  }
}
