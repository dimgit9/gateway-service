import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { SeanceClientGrpc } from './seance.grpc';
import { CreateSeanceRequestDTO } from './dto';
import { GetSeancesRequestDTO } from './dto/requests/get-seances.request';
import { ApiQuery } from '@nestjs/swagger';

@Controller('seances')
export class SeanceController {
  constructor(private readonly seanceClient: SeanceClientGrpc) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async getBySlug(@Body() dto: CreateSeanceRequestDTO) {
    return await this.seanceClient.call('createSeance', dto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAll(@Query() dto: GetSeancesRequestDTO) {
    const response = await this.seanceClient.call('listSeances', dto);

    return Array.isArray(response.seances) ? response.seances : [];
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getById(@Param('id') id: string) {
    const response = await this.seanceClient.call('getSeance', { id });

    return response.seance;
  }

  @Get('movie/:id')
  @HttpCode(HttpStatus.OK)
  @ApiQuery({
    name: 'date',
    required: false,
    type: String,
    example: '2026-06-30',
  })
  async listByMovie(
    @Param('id') movieId: string,
    @Query('date') date?: string,
  ) {
    const response = await this.seanceClient.call('listSeancesByMovie', {
      movieId,
      date,
    });

    return Array.isArray(response.seances) ? response.seances : [];
  }
}
